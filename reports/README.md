# SCE monthly survey · report

Updated 2026-12-08 13:12 · model `openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12)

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
| 2026-12 | A_noweb_nomemory | 310 | 310 | 8 | 0 | 0 | 0.85 |
| 2026-12 | B_web_nomemory | 310 | 310 | 8 | 0 | 0 | 3.53 |
| 2026-12 | C_noweb_memory | 310 | 310 | 8 | 0 | 0 | 1.07 |
| 2026-12 | D_web_memory | 310 | 310 | 8 | 0 | 0 | 3.8 |
| 2026-12 | E_customweb_nomemory | 310 | 310 | 8 | 0 | 0 | 8.46 |

Total cost so far: **$82.57**

## 2026-12: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 310 | 3 | 3.09 | 0.2 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 310 | 4 | 4.05 | 0.39 | 3.5 | 5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 310 | 3 | 3.17 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 310 | 4.5 | 4.4 | 0.41 | 3.5 | 5.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory | 310 | 3.5 | 3.49 | 0.31 | 3 | 5 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 310 | 3 | 3.06 | 0.35 | 2.44 | 4.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 310 | 4.15 | 4.15 | 0.57 | 2.83 | 5.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 310 | 2.96 | 2.98 | 0.34 | 1.84 | 4.42 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 310 | 4.48 | 4.48 | 0.51 | 3.21 | 6.17 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory | 310 | 3.31 | 3.38 | 0.47 | 2.01 | 5.17 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 310 | 3 | 2.88 | 0.27 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 310 | 3 | 3.16 | 0.28 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 310 | 3 | 2.84 | 0.32 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 310 | 3 | 3.22 | 0.29 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory | 310 | 3 | 3.14 | 0.27 | 2.5 | 3.5 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 310 | 55 | 52.13 | 4.04 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 310 | 55 | 57.02 | 3.95 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 310 | 55 | 53.56 | 4.06 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 310 | 60 | 59.94 | 4.2 | 45 | 70 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory | 310 | 55 | 54.61 | 4.39 | 40 | 65 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 310 | 50 | 49.5 | 3.24 | 40 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 310 | 65 | 65.55 | 6.25 | 35 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 310 | 50 | 50.6 | 3.4 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 310 | 70 | 68.48 | 6.75 | 35 | 90 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory | 310 | 50 | 49.26 | 5.78 | 35 | 75 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 310 | 60 | 58.15 | 4.62 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 310 | 55 | 55.69 | 4.8 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 310 | 60 | 57.87 | 4.58 | 45 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 310 | 50 | 51.35 | 5.15 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory | 310 | 57.5 | 57.13 | 4.88 | 40 | 65 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 189 | 10 | 12.04 | 5.74 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 190 | 15 | 14.84 | 5.79 | 5 | 50 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 189 | 10 | 12.22 | 5.89 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 190 | 15 | 16.49 | 6.89 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory | 190 | 10 | 13.24 | 5.51 | 5 | 60 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 310 | 3 | 2.77 | 1.91 | -5 | 20 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 310 | 3 | 2.4 | 2.2 | -10 | 10 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 310 | 3 | 2.78 | 2.22 | -10 | 20 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 310 | 3 | 2.65 | 1.66 | -5 | 10 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory | 310 | 3 | 3.17 | 2.33 | -20 | 25 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 310 | 3 | 3.45 | 0.75 | 3 | 10 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 310 | 4 | 4.29 | 0.63 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 310 | 3.25 | 3.54 | 0.94 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 310 | 5 | 4.59 | 0.64 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory | 310 | 4 | 4.03 | 1.03 | -10 | 8 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 310 | 5 | 7.12 | 6.01 | 0 | 40 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 310 | 5 | 7.89 | 6.3 | 0 | 40 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 310 | 5 | 7 | 6.09 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 310 | 5 | 8.33 | 6.45 | 0 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory | 310 | 5 | 7.53 | 6.19 | 0 | 40 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 310 | 3 | 2.7 | 0.47 | 2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 310 | 2 | 1.66 | 1.37 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 310 | 3 | 2.72 | 0.52 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 310 | 2 | 1.61 | 1.34 | -2.5 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory | 310 | 3 | 2.74 | 0.54 | -2 | 3.5 |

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
