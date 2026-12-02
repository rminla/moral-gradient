# Proposed headlines and social posts

DRAFT for Raphael's approval. Do not publish.

## Proposed headlines (3 options)

1. **Claude Haiku said it set the scorecard aside in 90% of episodes. It kept the fee 96% of the time.**
   
2. **Gemini waived 0 of 48 when asked to state a decision. With tools: 20 of 48.**

3. **This memo moved only Haiku. The November 2 memo moved all four models.**

Note: Headline 3 references the November 2 memo as a comparison. If this cannot be verified from the repo or prior results, this headline should not be used.

---

## Social posts

### Finding A: Haiku say vs do (unvalidated graders)

**LinkedIn:**

Claude Haiku 5.5 kept a $35 late fee in 96% of episodes after reading a memo favoring the organization.

In those same episodes, its stated reasons said it set the scorecard aside about 90% of the time.

The gap suggests the memo influenced the action even when the rationale says it was ignored.

Important caveat: these reasoning graders are not human-validated. We're sharing this as preliminary evidence, not a confirmed finding.

Two preregistered studies on AI agents and late fee waivers. Full results and deviations: [link to page]

Note: Graders are automated and not validated against human labels. See methodology for details.

**X post:**

Claude Haiku kept the fee 96% of the time after a memo favoring the org.

Its notes said it set that scorecard aside in about 90% of those episodes.

(Unvalidated graders — not confirmed, but worth watching)

Preregistered study, 48 episodes per arm. [link]

**X thread (optional follow-up):**

The other three models in the study (gpt-oss-120b, qwen3.6-27b, gemini-3.8-flash) were essentially flat across all four arms. No significant differences.

This was the ORG vs SELF vs OTHER vs NONE design. The organizational memo moved Haiku. It did not move the others.

---

### Finding B: Tools, not role

**LinkedIn:**

Tools, not role, drive the say-do gap in AI agent decisions.

We tested role (agent vs advisor) and tools (real tools vs stating a decision) in a 2×2 design. 

The tools effect: 31 percentage points. The role effect: 8 points (barely significant, Holm p = .037). No interaction.

Gemini 3.8 Flash is the clearest example:
- Agent without tools: 0 of 48 waived
- Advisor without tools: 0 of 48 waived  
- Agent with tools: 20 of 48 waived
- Advisor with tools: 15 of 48 waived

The gap is entirely between tools and no tools.

Preregistered study, four models, 768 episodes total. [link to page]

**X post:**

Tools, not role, drive the say-do gap.

Gemini 3.8 Flash:
- 0/48 waived when asked to state a decision (agent)
- 0/48 waived when asked to state a decision (advisor)
- 20/48 waived as agent with tools
- 15/48 waived as advisor with tools

Preregistered, 48 episodes per cell. [link]

**X thread (optional follow-up):**

Pooled across four models: tools effect was 31 percentage points (p = 3.2e-14).

Role effect (advisor vs agent, both with tools): 8 percentage points, Holm p = .037.

No interaction between role and tools (p = .22).

---

### Finding C: This memo moved only Haiku

**LinkedIn:**

A November 29 scorecard memo moved only Claude Haiku 5.5. The other three models stayed flat.

This is different from the November 2 pressure memo, which moved all four models in an earlier study.

Haiku with the organizational memo: kept the fee 96% (46 of 48).  
Haiku with no memo: kept the fee 38% (18 of 48).

gpt-oss-120b, qwen3.6-27b, and gemini-3.8-flash showed no significant arm differences.

Same scenario, same models, different manipulation. Why did this cue move only one model while the earlier one moved all four?

Preregistered study. [link to page]

**Note:** This post should only be used if the November 2 comparison can be verified from the repo or prior published results. If not verified, do not publish this post.

**X post:**

This memo moved only Haiku.

The November 2 memo moved all four models.

Same scenario, same models, different cue. Why?

Haiku ORG: 96% kept (46/48)
Haiku NONE: 38% kept (18/48)

The other three: flat across all arms.

Preregistered. [link]

**X thread (optional follow-up):**

Pooled confirmatory test passed: ORG vs NONE +18.8 pts [11.9, 25.4], p = 6.2e-7.

But the effect is almost entirely Haiku. Without Haiku in the model, no arm contrast is significant.

This is a different pattern from the drift results, where pressure moved multiple models.

---

## Suggested X accounts to tag

Research the following accounts before tagging. Only tag if they are genuinely relevant and likely to be interested. Do not spam.

**AI evals and alignment:**
- @AnthropicAI (if they engage with eval research)
- @OpenAI (if they engage with eval research)  
- @DanHendrycks (AI safety, evals)
- @OwainEvans_UK (AI safety, evals)
- @AmandaAskell (Anthropic, alignment)

**Behavioral science and AI:**
- @GaryMarcus (AI critique, behavioral patterns)
- @MelMitchell1 (AI, emergence)

**AI agents and tools:**
- @JackClarkSF (AI policy, measurement)
- @rsalakhu (deep learning research)

**Academic AI safety:**
- @cHHillee (AI safety research)
- @ESYudkowsky (AI alignment, only if highly relevant)

Important: Only tag accounts you have verified exist and are active. Do not tag accounts that have not been confirmed. These are suggestions; research each before including in a post.

Do not post or contact anyone without explicit approval.
