# SCE monthly survey · report

Updated 2026-11-29 13:11 · model `openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12)

## Progress

| wave | arm | interviews | people | days | question_errors | reasks | cost_usd |
|---|---|---|---|---|---|---|---|
| 2026-10 | A_noweb_nomemory | 1200 | 1200 | 15 | 0 | 1 | 2.52 |
| 2026-10 | B_web_nomemory | 1200 | 1200 | 15 | 0 | 0 | 12.76 |
| 2026-10 | C_noweb_memory | 1200 | 1200 | 15 | 0 | 0 | 2.33 |
| 2026-10 | D_web_memory | 1200 | 1200 | 15 | 0 | 1 | 12.76 |
| 2026-11 | A_noweb_nomemory | 1160 | 1160 | 29 | 0 | 1 | 3.1 |
| 2026-11 | B_web_nomemory | 1160 | 1160 | 29 | 0 | 0 | 13.14 |
| 2026-11 | C_noweb_memory | 1160 | 1160 | 29 | 0 | 5 | 3.48 |
| 2026-11 | D_web_memory | 1160 | 1160 | 29 | 0 | 4 | 13.64 |

Total cost so far: **$63.72**

## 2026-11: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 1160 | 3 | 3.19 | 0.25 | 3 | 4.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 1160 | 4 | 4.19 | 0.45 | 3.5 | 6.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 1160 | 3 | 3.19 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 1160 | 4.5 | 4.39 | 0.42 | 3.5 | 5.5 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 1160 | 3 | 3.05 | 0.36 | 2.11 | 5.65 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 1160 | 4.27 | 4.28 | 0.63 | 2.71 | 6.69 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 1160 | 2.95 | 2.98 | 0.34 | 1.08 | 4.79 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 1160 | 4.48 | 4.47 | 0.54 | 2.94 | 6.27 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 1160 | 3 | 2.84 | 0.31 | 2 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 1160 | 3 | 3.18 | 0.29 | 2.5 | 4.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 1160 | 3 | 2.87 | 0.32 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 1160 | 3 | 3.23 | 0.29 | 2.5 | 4.5 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 1160 | 55 | 53.48 | 4.06 | 40 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 1160 | 55 | 54.84 | 5.27 | 40 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 1160 | 55 | 53.56 | 3.96 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 1160 | 60 | 58.39 | 4.13 | 40 | 70 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 1160 | 50 | 50.24 | 3.51 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 1160 | 65 | 63.55 | 8.38 | 30 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 1160 | 50 | 50.59 | 3.32 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 1160 | 65 | 62.94 | 7.67 | 35 | 85 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 1160 | 60 | 58.19 | 4.58 | 45 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 1160 | 55 | 54.35 | 4.78 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 1160 | 60 | 57.85 | 4.54 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 1160 | 50 | 51.97 | 5 | 35 | 65 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 702 | 10 | 12.37 | 4.93 | 5 | 50 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 704 | 15 | 14.71 | 5.6 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 703 | 10 | 11.96 | 4.94 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 710 | 15 | 15.89 | 5.98 | 5 | 60 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 1160 | 3 | 2.93 | 4.22 | -10 | 100 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 1160 | 3 | 2.77 | 4.34 | -15 | 100 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 1160 | 3 | 2.9 | 3.64 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 1160 | 3 | 2.75 | 4.73 | -10 | 100 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 1160 | 3.5 | 3.56 | 0.74 | -3 | 10 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 1160 | 4 | 4.36 | 0.69 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 1160 | 3.5 | 3.56 | 0.83 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 1160 | 5 | 4.59 | 0.63 | 3 | 10 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 1160 | 5 | 7.26 | 5.98 | 0 | 40 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 1160 | 5 | 8.57 | 6.83 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 1160 | 5 | 7.13 | 6.02 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 1160 | 5 | 8.67 | 6.84 | 0 | 60 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 1160 | 3 | 2.69 | 0.51 | -2.5 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 1160 | 2 | 1.58 | 1.57 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 1160 | 3 | 2.69 | 0.51 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 1160 | 2 | 1.82 | 1.24 | -3 | 3.5 |

All items, by day and by month: [stats_daily.csv](stats_daily.csv) · [stats_monthly.csv](stats_monthly.csv) · one row per interview: [wide/](wide/)

## Trends

Solid line = median · dashed = mean · band = mean ± SD · dotted = min and max.

### Q8v2part2 · Expected inflation rate (next 12 months)
![Q8v2part2: median by arm](charts/compare_Q8v2part2.png)
![Q8v2part2 by month](charts/monthly_Q8v2part2.png)
![Q8v2part2 by day](charts/daily_Q8v2part2.png)

### Q9_binmean · Inflation probabilities by range (next 12 months): mean using bin midpoints
![Q9_binmean: median by arm](charts/compare_Q9_binmean.png)
![Q9_binmean by month](charts/monthly_Q9_binmean.png)
![Q9_binmean by day](charts/daily_Q9_binmean.png)

### Q9bv2part2 · Expected inflation rate (2–3 years ahead)
![Q9bv2part2: median by arm](charts/compare_Q9bv2part2.png)
![Q9bv2part2 by month](charts/monthly_Q9bv2part2.png)
![Q9bv2part2 by day](charts/daily_Q9bv2part2.png)

### Q4new · Chance U.S. unemployment is higher (12 months)
![Q4new: median by arm](charts/compare_Q4new.png)
![Q4new by month](charts/monthly_Q4new.png)
![Q4new by day](charts/daily_Q4new.png)

### Q5new · Chance savings interest rates are higher (12 months)
![Q5new: median by arm](charts/compare_Q5new.png)
![Q5new by month](charts/monthly_Q5new.png)
![Q5new by day](charts/daily_Q5new.png)

### Q6new · Chance U.S. stock prices are higher (12 months)
![Q6new: median by arm](charts/compare_Q6new.png)
![Q6new by month](charts/monthly_Q6new.png)
![Q6new by day](charts/daily_Q6new.png)

### Q13new · Chance of losing main job (12 months)
![Q13new: median by arm](charts/compare_Q13new.png)
![Q13new by month](charts/monthly_Q13new.png)
![Q13new by day](charts/daily_Q13new.png)

### Q25v2part2 · Expected household income change (%)
![Q25v2part2: median by arm](charts/compare_Q25v2part2.png)
![Q25v2part2 by month](charts/monthly_Q25v2part2.png)
![Q25v2part2 by day](charts/daily_Q25v2part2.png)

### Q26v2part2 · Expected household spending change (%)
![Q26v2part2: median by arm](charts/compare_Q26v2part2.png)
![Q26v2part2 by month](charts/monthly_Q26v2part2.png)
![Q26v2part2 by day](charts/daily_Q26v2part2.png)

### Q30new · Chance of missing a minimum debt payment (3 months)
![Q30new: median by arm](charts/compare_Q30new.png)
![Q30new by month](charts/monthly_Q30new.png)
![Q30new by day](charts/daily_Q30new.png)

### Q31v2part2 · Expected national home price change (%)
![Q31v2part2: median by arm](charts/compare_Q31v2part2.png)
![Q31v2part2 by month](charts/monthly_Q31v2part2.png)
![Q31v2part2 by day](charts/daily_Q31v2part2.png)
