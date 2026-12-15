# SCE monthly survey · report

Updated 2026-12-15 13:15 · model `anthropic/claude-haiku-5.5, openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12), `A_noweb_nomemory_haiku` (web off, memory off, from 2026-12), `B_web_nomemory_haiku` (web on, memory off, from 2026-12), `E_customweb_nomemory_haiku` (web own searches, memory off, from 2026-12)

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
| 2026-12 | A_noweb_nomemory | 581 | 581 | 15 | 0 | 1 | 1.57 |
| 2026-12 | A_noweb_nomemory_haiku | 366 | 366 | 7 | 0 | 0 | 7.64 |
| 2026-12 | B_web_nomemory | 581 | 581 | 15 | 0 | 0 | 6.61 |
| 2026-12 | B_web_nomemory_haiku | 366 | 366 | 7 | 0 | 3 | 15.67 |
| 2026-12 | C_noweb_memory | 581 | 581 | 15 | 0 | 0 | 1.98 |
| 2026-12 | D_web_memory | 581 | 581 | 15 | 0 | 0 | 7.1 |
| 2026-12 | E_customweb_nomemory | 581 | 581 | 15 | 0 | 0 | 15.84 |
| 2026-12 | E_customweb_nomemory_haiku | 366 | 366 | 7 | 0 | 2 | 23.84 |

Total cost so far: **$145.11**

## 2026-12: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 581 | 3 | 3.09 | 0.2 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory_haiku | 366 | 4 | 3.6 | 0.48 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 581 | 4 | 4.03 | 0.4 | 3.5 | 5.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory_haiku | 366 | 3.75 | 3.75 | 0.26 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 581 | 3 | 3.19 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 581 | 4.5 | 4.46 | 0.43 | 3.5 | 6 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory | 581 | 3.5 | 3.49 | 0.29 | 3 | 5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory_haiku | 366 | 3.5 | 3.56 | 0.44 | 3 | 4 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 581 | 3 | 3.05 | 0.34 | 2.36 | 4.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory_haiku | 366 | 1.65 | 1.61 | 0.53 | 0 | 3.12 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 581 | 4.13 | 4.13 | 0.57 | 2.83 | 5.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory_haiku | 366 | 1.65 | 1.69 | 0.68 | -0.05 | 3.63 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 581 | 2.94 | 2.98 | 0.33 | 1.84 | 4.42 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 581 | 4.56 | 4.53 | 0.52 | 2.94 | 6.17 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory | 581 | 3.31 | 3.35 | 0.46 | 1.43 | 5.17 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory_haiku | 366 | 1.69 | 1.64 | 0.62 | -0.09 | 3.28 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 581 | 3 | 2.88 | 0.27 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory_haiku | 366 | 3 | 3.03 | 0.17 | 3 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 581 | 3 | 3.14 | 0.3 | 2.5 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory_haiku | 366 | 3 | 2.99 | 0.08 | 2.5 | 3 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 581 | 3 | 2.87 | 0.32 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 581 | 3.5 | 3.26 | 0.3 | 2.5 | 4.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory | 581 | 3 | 3.16 | 0.27 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory_haiku | 366 | 3 | 3.01 | 0.07 | 3 | 4 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 581 | 55 | 52.23 | 3.96 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory_haiku | 366 | 40 | 41.94 | 3.28 | 35 | 55 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 581 | 60 | 57.99 | 4.27 | 35 | 70 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory_haiku | 366 | 45 | 47.4 | 7.46 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 581 | 55 | 53.6 | 4.04 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 581 | 60 | 60.86 | 4.39 | 45 | 75 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory | 581 | 55 | 54.54 | 4.32 | 40 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory_haiku | 366 | 45 | 44.63 | 5.42 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 581 | 50 | 49.61 | 3.46 | 40 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory_haiku | 366 | 35 | 38.26 | 3.76 | 35 | 50 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 581 | 65 | 66.29 | 5.31 | 35 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory_haiku | 366 | 65 | 67.61 | 6.63 | 60 | 85 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 581 | 50 | 50.62 | 3.34 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 581 | 70 | 69.57 | 6.56 | 35 | 90 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory | 581 | 50 | 49.41 | 6.28 | 30 | 75 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory_haiku | 366 | 40 | 42.6 | 11.04 | 35 | 80 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 581 | 60 | 58.09 | 4.65 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory_haiku | 366 | 55 | 56.22 | 2.69 | 45 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 581 | 55 | 53.85 | 5.55 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory_haiku | 366 | 50 | 50.76 | 4.53 | 40 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 581 | 60 | 57.8 | 4.63 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 581 | 50 | 49.98 | 5.33 | 35 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory | 581 | 60 | 57.08 | 4.97 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory_haiku | 366 | 55 | 56.61 | 2.94 | 45 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 346 | 10 | 12.16 | 5.77 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory_haiku | 225 | 5 | 6.64 | 4.42 | 3 | 40 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 347 | 15 | 15.84 | 6.36 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory_haiku | 225 | 8 | 8.56 | 4.2 | 4 | 35 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 346 | 10 | 12.38 | 5.44 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 348 | 15 | 17.36 | 7.06 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory | 347 | 10 | 13.52 | 5.51 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory_haiku | 226 | 5 | 7.75 | 5.23 | 3 | 60 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 581 | 3 | 2.82 | 2.63 | -5 | 50 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory_haiku | 366 | 3 | 3.03 | 1.4 | -15 | 5 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 581 | 3 | 2.48 | 2.89 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory_haiku | 366 | 3 | 2.82 | 1.57 | -15 | 4 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 581 | 3 | 2.75 | 2.8 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 581 | 3 | 2.67 | 4.44 | -5 | 100 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory | 581 | 3 | 3.18 | 2.81 | -20 | 50 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory_haiku | 366 | 3 | 3.04 | 1.4 | -10 | 5 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 581 | 3 | 3.43 | 0.67 | 3 | 10 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory_haiku | 366 | 4 | 4.09 | 0.85 | -10 | 6 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 581 | 4 | 4.27 | 0.57 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory_haiku | 366 | 4 | 4.17 | 0.41 | 3 | 6 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 581 | 3.5 | 3.54 | 0.79 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 581 | 5 | 4.65 | 0.62 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory | 581 | 4 | 4.03 | 0.82 | -10 | 8 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory_haiku | 366 | 4 | 4.11 | 0.4 | 3 | 6 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 581 | 5 | 7.16 | 5.76 | 0 | 40 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory_haiku | 366 | 5 | 5.2 | 3.64 | 1 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 581 | 5 | 8.48 | 6.58 | 0 | 40 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory_haiku | 366 | 5 | 6.1 | 4.22 | 2 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 581 | 5 | 7.11 | 6.09 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 581 | 5 | 8.66 | 7.21 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory | 581 | 5 | 7.74 | 6.35 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory_haiku | 366 | 5 | 5.61 | 4.5 | 1 | 35 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 581 | 3 | 2.71 | 0.46 | 2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory_haiku | 366 | 4 | 3.94 | 0.24 | 3 | 4 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 581 | 2 | 1.37 | 1.62 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory_haiku | 366 | -3 | -1.89 | 2.67 | -5 | 4 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 581 | 3 | 2.7 | 0.51 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 581 | 2 | 1.56 | 1.35 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory | 581 | 3 | 2.72 | 0.55 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory_haiku | 366 | 3 | 3.04 | 1.51 | -3 | 4 |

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
