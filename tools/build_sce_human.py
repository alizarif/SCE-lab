"""Turn the New York Fed's public SCE chart-data workbook into two dashboard files.

    python tools/build_sce_human.py [path/to/FRBNY-SCE-Data.xlsx]

Without a path it reads the newest data/sce_public/FRBNY-SCE-Data*.xlsx. It writes

    dashboard/data/sce_human.json          one row per survey month: {"month": "2026-11", "<series>": value, ...}
    dashboard/data/sce_human_series.json   one row per series: what it is and which persona item it matches

These are the published national aggregates of the real SCE (all respondents, weighted by the New York Fed); no
person-level data is involved. tools/build_dashboard.py calls this too, so the daily build keeps them in place.
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dashboard" / "data"
SRC_DIR = ROOT / "data" / "sce_public"

# Demographic columns of the "… Demo" sheets → the persona panel's own group names (tools/build_dashboard.py).
GROUPS = {
    "age under 40": ("Age", "Under 40"), "age 40-60": ("Age", "40 to 60"), "age over 60": ("Age", "Over 60"),
    "education high school or less": ("Education", "High School"), "education some college": ("Education", "Some College"),
    "education ba or higher": ("Education", "College"),
    "income under 50k": ("Household income", "Under 50k"), "income 50-100k": ("Household income", "50k to 100k"),
    "income over 100k": ("Household income", "Over 100k"),
    "numeracy low": ("Numeracy", "Low"), "numeracy high": ("Numeracy", "High"),
    "region west": ("Region", "West"), "region midwest": ("Region", "Midwest"), "region south": ("Region", "South"),
    "region northeast": ("Region", "Northeast"),
}
CHOICES = {"much worse off": 1, "somewhat worse off": 2, "about the same": 3, "somewhat better off": 4, "much better off": 5,
           "much harder": 1, "somewhat harder": 2, "equally easy/hard": 3, "somewhat easier": 4, "much easier": 5}


def norm(s):
    return " ".join(str(s or "").replace("\n", " ").split()).strip()


def horizon(t):
    """1, 3 or 5 years ahead: the first horizon the text names (a title naming all three is the one-year block)."""
    t = t.lower().replace("-", " ")
    at = {h: min([t.find(w) for w in words if t.find(w) >= 0] or [10 ** 6])
          for h, words in ((1, ("one year", "1 year")), (3, ("three year", "3 year")), (5, ("five year", "5 year")))}
    best = min(at, key=at.get)
    return best if at[best] < 10 ** 6 else 1


def stat_of(t):
    t = t.lower()
    if "25th" in t:
        return "p25"
    if "75th" in t:
        return "p75"
    if "mean" in t:
        return "mean"
    return "median"


def match(sheet, block, col):
    """Which persona item (and statistic) a column of the workbook lines up with. None: shown as real SCE only."""
    s, b, c = sheet.lower(), block.lower(), col.lower()
    full = f"{b} {c}"
    h = horizon(full)
    st = stat_of(full)
    if s.startswith("inflation expectations distr"):
        return {"item": {1: "Q9_binmean", 3: "Q9c_binmean", 5: "Q9new2_binmean"}[h], "stat": "people_share", "bucket": col}
    if s.startswith("prob of infl outcome"):
        return {"item": {1: "Q9", 3: "Q9c", 5: "Q9new2"}[h], "stat": "prob_bucket", "bucket": col}
    if s.startswith("inflation expectations"):
        point = "point" in full
        if point:
            return {"item": {1: "Q8v2part2", 3: "Q9bv2part2", 5: "Q1apart2"}[h], "stat": st}
        return {"item": {1: "Q9_binmean", 3: "Q9c_binmean", 5: "Q9new2_binmean"}[h], "stat": st}
    if s.startswith("home price expectations"):
        if "point" in full:
            return {"item": "Q31v2part2" if h == 1 else "C2part2", "stat": st}
        return {"item": "C1_binmean", "stat": st}
    if s.startswith("commodity"):
        m = {"gas": "C4_1", "food": "C4_2", "medical care": "C4_3", "college education": "C4_4", "rent": "C4_5", "gold": "C4_6"}
        return {"item": m.get(c), "stat": "median"} if m.get(c) else None
    if s.startswith("earnings growth"):
        return {"item": "Q23v2part2" if "point" in full else "Q24_binmean", "stat": st}
    if s.startswith("job separation"):
        if "voluntarily" in full or ("leaving" in full and "losing or leaving" not in full):
            return {"item": "Q14new", "stat": "mean"}
        return {"item": "Q13new", "stat": "mean"}
    if s.startswith("job finding"):
        return {"item": "Q22new", "stat": "mean"}
    if s.startswith("moving"):
        return {"item": "Q3", "stat": "mean"}
    if s.startswith("unemployment"):
        return {"item": "Q4new", "stat": "mean"}
    if s.startswith("hh income"):
        return {"item": "Q25v2part2", "stat": st}
    if s.startswith("hh spending"):
        return {"item": "Q26v2part2", "stat": st}
    if s.startswith("taxes"):
        return {"item": "Q27v2part2", "stat": st}
    if s.startswith("credit availability"):
        return {"item": "Q28" if "ago" in b else "Q29", "stat": "share", "code": CHOICES.get(c)}
    if s.startswith("household financial"):
        return {"item": "Q1" if "ago" in b else "Q2", "stat": "share", "code": CHOICES.get(c)}
    if s.startswith("delinquency"):
        return {"item": "Q30new", "stat": "mean"}
    if s.startswith("interest rate"):
        return {"item": "Q5new", "stat": "mean"}
    if s.startswith("stock"):
        return {"item": "Q6new", "stat": "mean"}
    if s.startswith("government debt"):
        return {"item": "C3part2", "stat": "median"}
    return None                      # uncertainty measures: no persona equivalent


def slug(s):
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")[:40]


def parse(path):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    series, months = [], {}
    used = set()
    for ws in wb.worksheets:
        rows = [list(r) for r in ws.iter_rows(values_only=True)]
        first = next((i for i, r in enumerate(rows) if isinstance(r[0], (int, float)) and r[0] > 200000), None)
        if first is None:
            continue
        title = norm(rows[1][0]) if len(rows) > 1 else ws.title
        heads = rows[2:first]                       # 1 to 3 header rows above the data
        width = max(len(r) for r in rows[first:])
        is_demo = ws.title.strip().lower().endswith("demo")
        # a block is a run of columns between date columns / empty separators
        block_title, group_name, block_no = "", "", 0
        for j in range(1, width):
            # a block's title can sit above its date column, so read titles before skipping any column
            if len(heads) >= 2:
                t0 = norm(heads[0][j]) if j < len(heads[0]) else ""
                if t0:
                    block_title = t0
            if all((r[j] if j < len(r) else None) in (None, "") for r in rows[first:]):
                continue
            col0 = rows[first][j] if j < len(rows[first]) else None
            if isinstance(col0, (int, float)) and col0 == rows[first][0]:
                block_no += 1                       # a repeated date column starts the next block
                continue
            labels = [norm(h[j]) if j < len(h) else "" for h in heads]
            # forward-fill block titles across a block
            for k, lab in enumerate(labels[:-1]):
                if lab and k > 0:
                    group_name = lab
            col = labels[-1] if labels and labels[-1] else (labels[0] if labels else "")
            if not col:
                continue
            if len(heads) >= 3 and labels[1]:
                group_name = labels[1]
            dim = grp = None
            label_group = col
            if is_demo:
                key = (group_name if len(heads) >= 3 else col).lower()
                key = norm(key)
                if key in GROUPS:
                    dim, grp = GROUPS[key]
            blk = block_title or title
            m = match(ws.title.strip(), blk, col if not is_demo or len(heads) < 3 else col) or {}
            if is_demo and len(heads) < 3:
                # demo sheets: the column is the group, the block says which measure
                m = match(ws.title.strip().replace(" Demo", ""), blk, blk) or {}
                if ws.title.lower().startswith("job separation") and block_no == 1:
                    m = {"item": "Q14new", "stat": "mean"}     # second block: leaving the job voluntarily
            sid = slug(ws.title.replace(" Demo", "")) + "__" + slug(blk if is_demo else col)
            if is_demo:
                sid += "__" + slug(f"{dim}_{grp}" if dim else label_group)
                if len(heads) >= 3:
                    sid += "__" + slug(col)
            base, n = sid, 2
            while sid in used:
                sid, n = f"{base}_{n}", n + 1
            used.add(sid)
            key = f"s{len(series)}"
            series.append({"id": key, "name": sid, "sheet": ws.title.strip(), "topic": title, "block": blk if blk != title else "",
                           "column": col, "item": m.get("item"), "stat": m.get("stat") or stat_of(f"{blk} {col}"),
                           "code": m.get("code"), "bucket": m.get("bucket") or (col if len(heads) >= 3 else None),
                           "dimension": dim or ("All" if not is_demo else None), "group": grp or ("All" if not is_demo else label_group),
                           "horizon": horizon(f"{blk} {col}"), "unit": "%", "col": j + 1})
            for r in rows[first:]:
                d = r[0]
                if not isinstance(d, (int, float)):
                    continue
                v = r[j] if j < len(r) else None
                if isinstance(v, (int, float)):
                    mo = f"{int(d) // 100:04d}-{int(d) % 100:02d}"
                    months.setdefault(mo, {"month": mo})[key] = round(float(v), 3)
    out = [months[k] for k in sorted(months)]
    return series, out


def newest():
    files = sorted(SRC_DIR.glob("FRBNY-SCE-Data*.xlsx"))
    return files[-1] if files else None


def build(path=None, quiet=False):
    path = Path(path) if path else newest()
    if not path or not path.exists():
        return {}
    series, months = parse(path)
    OUT.mkdir(parents=True, exist_ok=True)
    sizes = {}
    for name, data in (("sce_human", months), ("sce_human_series", series)):
        p = OUT / f"{name}.json"
        p.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False))
        sizes[name] = p.stat().st_size
    if not quiet:
        print(f"{path.name}: {len(series)} series, {len(months)} months ({months[0]['month']} to {months[-1]['month']})")
    return sizes


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else None)
