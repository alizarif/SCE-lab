# SCE monthly survey · report

Updated 2026-12-25 13:15 · model `anthropic/claude-haiku-5.5, openai/gpt-6-luna` · arms: `A_noweb_nomemory` (web off, memory off), `B_web_nomemory` (web on, memory off), `C_noweb_memory` (web off, memory on), `D_web_memory` (web on, memory on), `E_customweb_nomemory` (web own searches, memory off, from 2026-12), `A_noweb_nomemory_haiku` (web off, memory off, from 2026-12), `B_web_nomemory_haiku` (web on, memory off, from 2026-12), `E_customweb_nomemory_haiku` (web own searches, memory off, from 2026-12)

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
| 2026-12 | A_noweb_nomemory | 968 | 968 | 25 | 0 | 1 | 2.61 |
| 2026-12 | A_noweb_nomemory_haiku | 887 | 887 | 17 | 0 | 1 | 18.3 |
| 2026-12 | B_web_nomemory | 968 | 968 | 25 | 0 | 0 | 10.97 |
| 2026-12 | B_web_nomemory_haiku | 887 | 887 | 17 | 0 | 6 | 37.43 |
| 2026-12 | C_noweb_memory | 968 | 968 | 25 | 0 | 0 | 3.3 |
| 2026-12 | D_web_memory | 968 | 968 | 25 | 0 | 0 | 11.8 |
| 2026-12 | E_customweb_nomemory | 968 | 968 | 25 | 0 | 0 | 26.38 |
| 2026-12 | E_customweb_nomemory_haiku | 887 | 887 | 17 | 0 | 5 | 57.54 |

Total cost so far: **$233.20**

## 2026-12: headline items

| item | label | arm | n | median | mean | sd | min | max |
|---|---|---|---|---|---|---|---|---|
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory | 968 | 3 | 3.08 | 0.19 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | A_noweb_nomemory_haiku | 887 | 4 | 3.56 | 0.49 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory | 968 | 4 | 3.91 | 0.39 | 3.5 | 5.5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | B_web_nomemory_haiku | 887 | 3.5 | 3.7 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | C_noweb_memory | 968 | 3 | 3.19 | 0.25 | 3 | 4 |
| Q8v2part2 | Expected inflation rate (next 12 months) | D_web_memory | 968 | 4.5 | 4.4 | 0.43 | 3.5 | 6 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory | 968 | 3.5 | 3.49 | 0.3 | 2.5 | 5 |
| Q8v2part2 | Expected inflation rate (next 12 months) | E_customweb_nomemory_haiku | 887 | 3.5 | 3.56 | 0.44 | 3 | 4 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory | 968 | 3 | 3.05 | 0.35 | 2.3 | 5.52 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | A_noweb_nomemory_haiku | 887 | 1.65 | 1.57 | 0.55 | -0.55 | 3.12 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory | 968 | 3.89 | 3.95 | 0.57 | 2.7 | 5.71 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | B_web_nomemory_haiku | 887 | 1.66 | 1.69 | 0.65 | -0.28 | 3.73 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | C_noweb_memory | 968 | 2.94 | 2.98 | 0.35 | 1.08 | 4.79 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | D_web_memory | 968 | 4.5 | 4.48 | 0.52 | 2.94 | 6.17 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory | 968 | 3.31 | 3.34 | 0.46 | 1.43 | 5.46 |
| Q9_binmean | Inflation probabilities by range (next 12 months): mean using bin midpoints | E_customweb_nomemory_haiku | 887 | 1.69 | 1.63 | 0.67 | -1.99 | 3.71 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory | 968 | 3 | 2.88 | 0.27 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | A_noweb_nomemory_haiku | 887 | 3 | 3.04 | 0.19 | 3 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory | 968 | 3 | 3.11 | 0.28 | 2.5 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | B_web_nomemory_haiku | 887 | 3 | 3 | 0.07 | 2.5 | 4 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | C_noweb_memory | 968 | 3 | 2.87 | 0.32 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | D_web_memory | 968 | 3 | 3.24 | 0.29 | 2.5 | 4.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory | 968 | 3 | 3.16 | 0.28 | 2.5 | 3.5 |
| Q9bv2part2 | Expected inflation rate (2–3 years ahead) | E_customweb_nomemory_haiku | 887 | 3 | 3 | 0.07 | 2.5 | 4 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory | 968 | 55 | 52.25 | 3.92 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | A_noweb_nomemory_haiku | 887 | 40 | 42.03 | 3.34 | 35 | 55 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory | 968 | 60 | 57.27 | 4.69 | 35 | 70 |
| Q4new | Chance U.S. unemployment is higher (12 months) | B_web_nomemory_haiku | 887 | 45 | 45.22 | 6.92 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | C_noweb_memory | 968 | 55 | 53.59 | 4.03 | 40 | 60 |
| Q4new | Chance U.S. unemployment is higher (12 months) | D_web_memory | 968 | 60 | 60.47 | 4.47 | 45 | 75 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory | 968 | 55 | 54.36 | 4.48 | 35 | 65 |
| Q4new | Chance U.S. unemployment is higher (12 months) | E_customweb_nomemory_haiku | 887 | 45 | 44.1 | 5.06 | 35 | 65 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory | 968 | 50 | 49.74 | 3.42 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | A_noweb_nomemory_haiku | 887 | 40 | 38.51 | 3.76 | 35 | 50 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory | 968 | 65 | 64.78 | 6.62 | 35 | 80 |
| Q5new | Chance savings interest rates are higher (12 months) | B_web_nomemory_haiku | 887 | 65 | 65.48 | 7.52 | 35 | 85 |
| Q5new | Chance savings interest rates are higher (12 months) | C_noweb_memory | 968 | 50 | 50.6 | 3.34 | 35 | 60 |
| Q5new | Chance savings interest rates are higher (12 months) | D_web_memory | 968 | 70 | 68.51 | 6.82 | 35 | 90 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory | 968 | 50 | 49.4 | 6.52 | 25 | 75 |
| Q5new | Chance savings interest rates are higher (12 months) | E_customweb_nomemory_haiku | 887 | 40 | 42.05 | 10.66 | 35 | 80 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory | 968 | 60 | 58.2 | 4.58 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | A_noweb_nomemory_haiku | 887 | 55 | 56.1 | 2.72 | 45 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory | 968 | 55 | 54.73 | 5.41 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | B_web_nomemory_haiku | 887 | 55 | 53.38 | 4.8 | 40 | 60 |
| Q6new | Chance U.S. stock prices are higher (12 months) | C_noweb_memory | 968 | 60 | 57.82 | 4.61 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | D_web_memory | 968 | 50 | 50.73 | 5.31 | 35 | 65 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory | 968 | 60 | 57.1 | 4.95 | 40 | 70 |
| Q6new | Chance U.S. stock prices are higher (12 months) | E_customweb_nomemory_haiku | 887 | 55 | 56.48 | 2.95 | 45 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory | 575 | 10 | 11.84 | 5.11 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | A_noweb_nomemory_haiku | 526 | 5 | 6.51 | 3.67 | 3 | 40 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory | 576 | 15 | 15.35 | 5.75 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | B_web_nomemory_haiku | 525 | 8 | 8.08 | 3.68 | 4 | 35 |
| Q13new | Chance of losing main job (12 months) | C_noweb_memory | 577 | 10 | 12.08 | 4.95 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | D_web_memory | 580 | 15 | 16.82 | 6.35 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory | 577 | 10 | 13.19 | 4.89 | 5 | 60 |
| Q13new | Chance of losing main job (12 months) | E_customweb_nomemory_haiku | 527 | 5 | 7.54 | 4.37 | 3 | 60 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory | 968 | 3 | 2.88 | 2.96 | -5 | 50 |
| Q25v2part2 | Expected household income change (%) | A_noweb_nomemory_haiku | 887 | 3 | 2.97 | 1.41 | -15 | 5 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory | 968 | 3 | 2.64 | 3.37 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | B_web_nomemory_haiku | 887 | 3 | 2.85 | 1.48 | -15 | 5 |
| Q25v2part2 | Expected household income change (%) | C_noweb_memory | 968 | 3 | 2.88 | 3.57 | -10 | 50 |
| Q25v2part2 | Expected household income change (%) | D_web_memory | 968 | 3 | 2.79 | 5.01 | -5 | 100 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory | 968 | 3 | 3.32 | 3.72 | -20 | 50 |
| Q25v2part2 | Expected household income change (%) | E_customweb_nomemory_haiku | 887 | 3 | 2.99 | 1.58 | -15 | 10 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory | 968 | 3 | 3.43 | 0.72 | -3 | 10 |
| Q26v2part2 | Expected household spending change (%) | A_noweb_nomemory_haiku | 887 | 4 | 4.06 | 0.69 | -10 | 6 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory | 968 | 4 | 4.18 | 0.56 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | B_web_nomemory_haiku | 887 | 4 | 4.12 | 0.42 | 3 | 6 |
| Q26v2part2 | Expected household spending change (%) | C_noweb_memory | 968 | 3.5 | 3.56 | 0.82 | -5 | 10 |
| Q26v2part2 | Expected household spending change (%) | D_web_memory | 968 | 5 | 4.61 | 0.63 | 3 | 8 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory | 968 | 4 | 4.04 | 0.73 | -10 | 10 |
| Q26v2part2 | Expected household spending change (%) | E_customweb_nomemory_haiku | 887 | 4 | 4.06 | 0.76 | -10 | 6 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory | 968 | 5 | 7.25 | 5.99 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | A_noweb_nomemory_haiku | 887 | 5 | 5.36 | 3.87 | 1 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory | 968 | 5 | 8.55 | 6.78 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | B_web_nomemory_haiku | 887 | 5 | 6.03 | 4.17 | 2 | 35 |
| Q30new | Chance of missing a minimum debt payment (3 months) | C_noweb_memory | 968 | 5 | 7.12 | 6.09 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | D_web_memory | 968 | 5 | 8.63 | 7.08 | 0 | 60 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory | 968 | 5 | 7.64 | 6.04 | 0 | 50 |
| Q30new | Chance of missing a minimum debt payment (3 months) | E_customweb_nomemory_haiku | 887 | 5 | 5.58 | 4.51 | 1 | 35 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory | 968 | 3 | 2.7 | 0.48 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | A_noweb_nomemory_haiku | 887 | 4 | 3.93 | 0.26 | 3 | 4 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory | 968 | 2 | 1.32 | 1.69 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | B_web_nomemory_haiku | 887 | -3 | -1.3 | 2.98 | -5 | 4 |
| Q31v2part2 | Expected national home price change (%) | C_noweb_memory | 968 | 3 | 2.69 | 0.49 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | D_web_memory | 968 | 2 | 1.54 | 1.36 | -3 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory | 968 | 3 | 2.69 | 0.6 | -2 | 3.5 |
| Q31v2part2 | Expected national home price change (%) | E_customweb_nomemory_haiku | 887 | 3 | 3.07 | 1.37 | -3 | 4 |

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
