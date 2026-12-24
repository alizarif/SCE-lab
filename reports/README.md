# SCE monthly survey · report

Updated 2026-12-24 13:15 · model `anthropic/claude-haiku-5.5, openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12), `A_noweb_nomemory_haiku` (web off, memory off, from 2026-12), `B_web_nomemory_haiku` (web on, memory off, from 2026-12), `E_customweb_nomemory_haiku` (web own searches, memory off, from 2026-12)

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
| 2026-12 | A_noweb_nomemory | 930 | 930 | 24 | 0 | 1 | 2.51 |
| 2026-12 | A_noweb_nomemory_haiku | 835 | 835 | 16 | 0 | 0 | 17.24 |
| 2026-12 | B_web_nomemory | 930 | 930 | 24 | 0 | 0 | 10.55 |
| 2026-12 | B_web_nomemory_haiku | 835 | 835 | 16 | 0 | 5 | 35.28 |
| 2026-12 | C_noweb_memory | 930 | 930 | 24 | 0 | 0 | 3.17 |
| 2026-12 | D_web_memory | 930 | 930 | 24 | 0 | 0 | 11.34 |
| 2026-12 | E_customweb_nomemory | 930 | 930 | 24 | 0 | 0 | 25.34 |
| 2026-12 | E_customweb_nomemory_haiku | 835 | 835 | 16 | 0 | 5 | 54.18 |

Total cost so far: **$224.48**

## 2026-12: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 930 | 3 | 3.08 | 0.19 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory_haiku | 835 | 4 | 3.55 | 0.49 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 930 | 4 | 3.91 | 0.4 | 3.5 | 5.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory_haiku | 835 | 3.5 | 3.69 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 930 | 3 | 3.19 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 930 | 4.5 | 4.4 | 0.43 | 3.5 | 6 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory | 930 | 3.5 | 3.48 | 0.3 | 2.5 | 5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory_haiku | 835 | 3.5 | 3.56 | 0.44 | 3 | 4 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 930 | 3 | 3.05 | 0.35 | 2.36 | 5.52 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory_haiku | 835 | 1.65 | 1.57 | 0.56 | -0.55 | 3.12 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 930 | 3.92 | 3.96 | 0.58 | 2.7 | 5.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory_haiku | 835 | 1.65 | 1.69 | 0.66 | -0.28 | 3.73 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 930 | 2.92 | 2.98 | 0.35 | 1.08 | 4.79 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 930 | 4.49 | 4.48 | 0.53 | 2.94 | 6.17 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory | 930 | 3.31 | 3.35 | 0.45 | 1.43 | 5.46 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory_haiku | 835 | 1.69 | 1.62 | 0.66 | -1.99 | 3.71 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 930 | 3 | 2.88 | 0.27 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory_haiku | 835 | 3 | 3.03 | 0.18 | 3 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 930 | 3 | 3.11 | 0.28 | 2.5 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory_haiku | 835 | 3 | 3 | 0.08 | 2.5 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 930 | 3 | 2.87 | 0.32 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 930 | 3.1 | 3.24 | 0.29 | 2.5 | 4.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory | 930 | 3 | 3.15 | 0.28 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory_haiku | 835 | 3 | 3 | 0.06 | 2.5 | 4 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 930 | 55 | 52.19 | 3.93 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory_haiku | 835 | 40 | 42.04 | 3.36 | 35 | 55 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 930 | 60 | 57.35 | 4.66 | 35 | 70 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory_haiku | 835 | 45 | 45.34 | 6.99 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 930 | 55 | 53.56 | 4.06 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 930 | 60 | 60.51 | 4.48 | 45 | 75 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory | 930 | 55 | 54.37 | 4.51 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory_haiku | 835 | 45 | 44.14 | 5.09 | 35 | 65 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 930 | 50 | 49.67 | 3.41 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory_haiku | 835 | 40 | 38.49 | 3.77 | 35 | 50 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 930 | 65 | 64.69 | 6.68 | 35 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory_haiku | 835 | 65 | 65.46 | 7.65 | 35 | 85 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 930 | 50 | 50.59 | 3.3 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 930 | 70 | 68.47 | 6.86 | 35 | 90 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory | 930 | 50 | 49.41 | 6.6 | 25 | 75 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory_haiku | 835 | 40 | 42.21 | 10.77 | 35 | 80 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 930 | 60 | 58.14 | 4.59 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory_haiku | 835 | 55 | 56.11 | 2.72 | 45 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 930 | 55 | 54.51 | 5.32 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory_haiku | 835 | 55 | 53.17 | 4.83 | 40 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 930 | 60 | 57.75 | 4.61 | 40 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 930 | 50 | 50.63 | 5.32 | 35 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory | 930 | 60 | 57.06 | 4.95 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory_haiku | 835 | 55 | 56.47 | 2.95 | 45 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 548 | 10 | 11.88 | 5.17 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory_haiku | 497 | 5 | 6.47 | 3.68 | 3 | 40 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 549 | 15 | 15.39 | 5.79 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory_haiku | 496 | 8 | 8.1 | 3.71 | 4 | 35 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 550 | 10 | 12.11 | 5.02 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 553 | 15 | 16.91 | 6.42 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory | 550 | 10 | 13.21 | 4.93 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory_haiku | 498 | 5 | 7.52 | 4.43 | 3 | 60 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 930 | 3 | 2.86 | 2.92 | -5 | 50 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory_haiku | 835 | 3 | 2.98 | 1.42 | -15 | 5 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 930 | 3 | 2.59 | 3.02 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory_haiku | 835 | 3 | 2.85 | 1.49 | -15 | 5 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 930 | 3 | 2.82 | 3.28 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 930 | 3 | 2.75 | 4.85 | -5 | 100 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory | 930 | 3 | 3.25 | 3.42 | -20 | 50 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory_haiku | 835 | 3 | 2.99 | 1.56 | -15 | 10 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 930 | 3 | 3.42 | 0.7 | -3 | 10 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory_haiku | 835 | 4 | 4.06 | 0.71 | -10 | 6 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 930 | 4 | 4.18 | 0.56 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory_haiku | 835 | 4 | 4.12 | 0.42 | 3 | 6 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 930 | 3.5 | 3.55 | 0.8 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 930 | 5 | 4.61 | 0.63 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory | 930 | 4 | 4.04 | 0.74 | -10 | 10 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory_haiku | 835 | 4 | 4.06 | 0.78 | -10 | 6 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 930 | 5 | 7.23 | 5.98 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory_haiku | 835 | 5 | 5.32 | 3.86 | 1 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 930 | 5 | 8.54 | 6.83 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory_haiku | 835 | 5 | 6.02 | 4.19 | 2 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 930 | 5 | 7.07 | 6.07 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 930 | 5 | 8.62 | 7.15 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory | 930 | 5 | 7.64 | 6.09 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory_haiku | 835 | 5 | 5.55 | 4.52 | 1 | 35 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 930 | 3 | 2.7 | 0.49 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory_haiku | 835 | 4 | 3.93 | 0.26 | 3 | 4 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 930 | 2 | 1.28 | 1.71 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory_haiku | 835 | -3 | -1.37 | 2.95 | -5 | 4 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 930 | 3 | 2.68 | 0.5 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 930 | 2 | 1.52 | 1.38 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory | 930 | 3 | 2.69 | 0.58 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory_haiku | 835 | 3 | 3.06 | 1.37 | -3 | 4 |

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
