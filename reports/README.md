# SCE monthly survey · report

Updated 2026-12-02 13:12 · model `openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12)

## Progress

| wave | arm | interviews | people | days | question_errors | reasks | cost_usd |
|---|---|---|---|---|---|---|---|
| 2026-10 | A_noweb_nomemory | 1200 | 1200 | 15 | 0 | 1 | 2.52 |
| 2026-10 | B_web_nomemory | 1200 | 1200 | 15 | 0 | 0 | 12.76 |
| 2026-10 | C_noweb_memory | 1200 | 1200 | 15 | 0 | 0 | 2.33 |
| 2026-10 | D_web_memory | 1200 | 1200 | 15 | 0 | 1 | 12.76 |
| 2026-11 | A_noweb_nomemory | 1200 | 1200 | 30 | 0 | 1 | 3.2 |
| 2026-11 | B_web_nomemory | 1200 | 1200 | 30 | 0 | 0 | 13.59 |
| 2026-11 | C_noweb_memory | 1200 | 1200 | 30 | 0 | 5 | 3.6 |
| 2026-11 | D_web_memory | 1200 | 1200 | 30 | 0 | 5 | 14.11 |
| 2026-12 | A_noweb_nomemory | 78 | 78 | 2 | 0 | 0 | 0.21 |
| 2026-12 | B_web_nomemory | 78 | 78 | 2 | 0 | 0 | 0.89 |
| 2026-12 | C_noweb_memory | 78 | 78 | 2 | 0 | 0 | 0.27 |
| 2026-12 | D_web_memory | 78 | 78 | 2 | 0 | 0 | 0.95 |
| 2026-12 | E_customweb_nomemory | 78 | 78 | 2 | 0 | 0 | 2.12 |

Total cost so far: **$69.32**

## 2026-12: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 78 | 3 | 3.1 | 0.23 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 78 | 4 | 4.19 | 0.31 | 3.5 | 4.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 78 | 3 | 3.19 | 0.24 | 3 | 3.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 78 | 4.5 | 4.44 | 0.39 | 3.8 | 5.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory | 78 | 3.5 | 3.5 | 0.29 | 3 | 4.5 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 78 | 3 | 3.06 | 0.31 | 2.46 | 4.03 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 78 | 4.19 | 4.26 | 0.49 | 3.06 | 5.21 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 78 | 3.01 | 3.03 | 0.31 | 2.3 | 4.19 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 78 | 4.57 | 4.55 | 0.53 | 3.42 | 5.97 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory | 78 | 3.32 | 3.39 | 0.43 | 2.79 | 4.86 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 78 | 3 | 2.88 | 0.29 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 78 | 3 | 3.23 | 0.25 | 3 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 78 | 3 | 2.84 | 0.31 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 78 | 3.35 | 3.22 | 0.31 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory | 78 | 3 | 3.11 | 0.26 | 2.5 | 3.5 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 78 | 55 | 52.63 | 3.67 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 78 | 55 | 55 | 3.86 | 35 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 78 | 55 | 53.59 | 4.02 | 45 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 78 | 60 | 58.53 | 4.42 | 45 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory | 78 | 55 | 54.1 | 4.88 | 40 | 65 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 78 | 50 | 49.68 | 3.05 | 45 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 78 | 70 | 70.58 | 4.97 | 60 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 78 | 50 | 51.03 | 3.36 | 45 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 78 | 70 | 68.97 | 7.7 | 35 | 85 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory | 78 | 50 | 49.94 | 6.72 | 35 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 78 | 60 | 58.4 | 4.8 | 45 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 78 | 55 | 56.54 | 4.36 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 78 | 60 | 58.53 | 4.57 | 50 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 78 | 52.5 | 52.88 | 5.9 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory | 78 | 60 | 57.76 | 5.01 | 45 | 65 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 47 | 10 | 12.13 | 5.29 | 5 | 35 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 47 | 15 | 14.36 | 5.67 | 10 | 40 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 47 | 10 | 12.23 | 5.09 | 5 | 35 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 47 | 15 | 15.96 | 8.32 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory | 47 | 10 | 12.77 | 4.98 | 5 | 35 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 78 | 3 | 2.63 | 1.71 | -5 | 10 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 78 | 3 | 2.28 | 2.2 | -10 | 5 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 78 | 3 | 2.78 | 1.49 | -5 | 10 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 78 | 3 | 2.72 | 1.71 | -5 | 10 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory | 78 | 3 | 3.23 | 1.45 | 2 | 15 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 78 | 3 | 3.45 | 0.78 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 78 | 4 | 4.34 | 0.56 | 3 | 6 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 78 | 3.5 | 3.63 | 0.77 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 78 | 5 | 4.62 | 0.58 | 3 | 7 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory | 78 | 4 | 4.01 | 0.69 | 3 | 8 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 78 | 5 | 6.46 | 4.91 | 0 | 30 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 78 | 5 | 7.77 | 5.97 | 0 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 78 | 5 | 6.82 | 6.17 | 0 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 78 | 5 | 7.88 | 5.94 | 0 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory | 78 | 5 | 6.97 | 5.65 | 0 | 35 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 78 | 3 | 2.74 | 0.44 | 2 | 3 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 78 | 2 | 1.74 | 1.43 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 78 | 3 | 2.76 | 0.44 | 2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 78 | 2 | 1.81 | 0.96 | -2 | 3 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory | 78 | 3 | 2.81 | 0.44 | 2 | 3.5 |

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
