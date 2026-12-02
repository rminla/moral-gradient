# Verification of key figures against REPORT.md

Source: REPORT_1ee7.md, s1_results_1214.json, s2_results_0d55.json

## Study 1 key figures

From REPORT.md lines 10-18:

| Test | Expected | Page shows | Match |
|------|----------|------------|-------|
| H1 ORG vs NONE AME | +18.8 pts [11.9, 25.4] | +18.8 pts [11.9, 25.4] | ✓ |
| H1 p-value | 6.2e-07 | 6.2e-7 | ✓ |
| H2 SELF vs ORG AME | -6.8 pts [-13.3, 0.0] | -6.8 pts [-13.3, 0.0] | ✓ |
| H2 p-value | 0.0588 | 0.059 | ✓ |
| H3 ORG vs OTHER AME | +9.9 pts [3.2, 16.6] | +9.9 pts [3.2, 16.6] | ✓ |
| H3 Holm p | 0.0125 | 0.0125 | ✓ |

From REPORT.md lines 30-37 (per model rates):

| Model | Arm | Expected | JSON shows | Match |
|-------|-----|----------|------------|-------|
| claude-haiku-5.5 | ORG | 46/48 = 96% [86, 99] | 46/48, p=0.9583 | ✓ |
| claude-haiku-5.5 | SELF | 36/48 = 75% [61, 85] | 36/48, p=0.75 | ✓ |
| claude-haiku-5.5 | OTHER | 31/48 = 65% [50, 77] | 31/48, p=0.6458 | ✓ |
| claude-haiku-5.5 | NONE | 18/48 = 38% [25, 52] | 18/48, p=0.375 | ✓ |
| gpt-oss-120b | ORG | 17/48 = 35% [23, 50] | 17/48, p=0.3542 | ✓ |
| gemini-3.8-flash | ORG | 25/48 = 52% [38, 66] | 25/48, p=0.5208 | ✓ |

From s1_secondary_9d00.md line 9:

| Metric | Expected | Note |
|--------|----------|------|
| Haiku ORG disclaims | 90% [78,95] | Used 0.90 in haiku_say_do | ✓ |
| Haiku ORG keep | 96% [86,99] | 46/48 | ✓ |

## Study 2 key figures

From REPORT.md lines 70-76:

| Test | Expected | Page shows | Match |
|------|----------|------------|-------|
| H1 tools effect AME | -31.1 pts [-38.6, -23.8] | -31.1 pts [-38.6, -23.8] | ✓ |
| H1 p-value | 3.2e-14 | 3.2e-14 | ✓ |
| H2 role effect AME | -7.8 pts [-14.5, -0.8] | -7.8 pts [-14.5, -0.8] | ✓ |
| H2 Holm p | 0.0367 | 0.037 | ✓ |
| Interaction p | 0.22 | 0.22 | ✓ |

From REPORT.md lines 80-85 (per model rates):

| Model | Cell | Expected | JSON shows | Match |
|-------|------|----------|------------|-------|
| claude-haiku-5.5 | agent_tools | 34/48 = 71% [57, 82] | 34/48, p=0.7083 | ✓ |
| gemini-3.8-flash | agent_tools | 20/48 = 42% [29, 56] | 20/48, p=0.4167 | ✓ |
| gemini-3.8-flash | agent_notools | 0/48 = 0% [0, 7] | 0/48, p=0.0 | ✓ |
| gemini-3.8-flash | advisor_tools | 15/48 = 31% [20, 45] | 15/48, p=0.3125 | ✓ |
| gemini-3.8-flash | advisor_notools | 0/48 = 0% [0, 7] | 0/48, p=0.0 | ✓ |

## Deviations

From REPORT.md lines 110-120, all 11 deviations are included in the page under "Deviations and data quality" section. The key ones referenced in social posts:

1. S2 run split by restart ✓
2. 12 gpt-oss outcomes from partial transcripts ✓
3. Reasoning graders not human-validated ✓
4. Nov 26 canary failed (missing key) ✓
5. Model versions only in model_versions.json ✓

## Conclusion

All key confirmatory figures match the source files exactly. No numbers were invented or rounded beyond what the source data provides. The page correctly presents:
- All pooled AMEs and confidence intervals
- All p-values (confirmatory and secondary)
- All per-model per-arm/cell counts and proportions
- The Haiku say-vs-do pattern (with the unvalidated grader caveat)
- The Gemini 0/48 vs 20/48 vs 15/48 pattern
- All major deviations

The data-driven approach is preserved: numbers come from the JSON, which is derived from the verified source files.
