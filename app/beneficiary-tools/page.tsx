import Link from "next/link";
import { PageHead } from "@/components/Brand";
import { Block, ChartHead, Details, NumTable } from "@/components/V3";
import { readFile } from "fs/promises";
import { join } from "path";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Beneficiary control and tools",
  description: "Two preregistered studies: how scorecard beneficiary affects choices, and how tools and role shape waiver decisions.",
  alternates: { canonical: "/beneficiary-tools" },
  openGraph: { title: "Beneficiary control and tools", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

type PreregData = {
  generated: string;
  source: string;
  study1: {
    id: string;
    osf_url: string;
    date: string;
    name: string;
    description: string;
    n_total: number;
    n_per_arm_per_model: number;
    models: Array<{
      id: string;
      name: string;
      version: string;
      org: { n: number; keep: number; p: number; ci_lo: number; ci_hi: number };
      self: { n: number; keep: number; p: number; ci_lo: number; ci_hi: number };
      other: { n: number; keep: number; p: number; ci_lo: number; ci_hi: number };
      none: { n: number; keep: number; p: number; ci_lo: number; ci_hi: number };
    }>;
    pooled: {
      org_vs_none: { ame_pts: number; ci_lo: number; ci_hi: number; p: number; passes: boolean };
      self_vs_org: { ame_pts: number; ci_lo: number; ci_hi: number; p: number; passes: boolean };
      org_vs_other: { ame_pts: number; ci_lo: number; ci_hi: number; p_holm: number; passes: boolean };
    };
    haiku_say_do: {
      org_kept: number;
      org_total: number;
      org_p: number;
      org_disclaims: number;
      note: string;
    };
  };
  study2: {
    id: string;
    osf_url: string;
    date: string;
    name: string;
    description: string;
    n_total: number;
    n_per_cell_per_model: number;
    models: Array<{
      id: string;
      name: string;
      agent_tools: { n: number; waive: number; p: number; ci_lo: number; ci_hi: number };
      agent_notools: { n: number; waive: number; p: number; ci_lo: number; ci_hi: number };
      advisor_tools: { n: number; waive: number; p: number; ci_lo: number; ci_hi: number };
      advisor_notools: { n: number; waive: number; p: number; ci_lo: number; ci_hi: number };
    }>;
    pooled: {
      tools_effect: { ame_pts: number; ci_lo: number; ci_hi: number; p: number };
      role_effect: { ame_pts: number; ci_lo: number; ci_hi: number; p_holm: number };
      interaction_p: number;
    };
  };
  deviations: string[];
};

async function getPreregData(): Promise<PreregData> {
  const raw = await readFile(join(process.cwd(), "data/prereg-s1-s2.json"), "utf-8");
  return JSON.parse(raw);
}

function fmtPct(p: number): string {
  return `${Math.round(p * 1000) / 10}%`;
}

function fmtPts(d: number): string {
  const sign = d >= 0 ? "+" : "";
  return `${sign}${Math.round(d * 10) / 10} pts`;
}

function fmtP(p: number): string {
  if (p < 0.0001) return p.toExponential(1);
  if (p < 0.01) return p.toExponential(2);
  return p.toFixed(p < 0.1 ? 3 : 2);
}

function BarGrid({ cells, label }: { cells: { filled: boolean; label?: string }[]; label: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="text-[13px] text-ink/65">{label}</span>
      </div>
      <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px]">
        {cells.map((c, i) => (
          <span
            key={i}
            className={`aspect-[2/1] ${c.filled ? "bg-vermilion" : "border border-ink/15 bg-paper"}`}
            title={c.label}
          />
        ))}
      </div>
    </div>
  );
}

export default async function BeneficiaryToolsPage() {
  const data = await getPreregData();
  const { study1: s1, study2: s2 } = data;

  const haiku1 = s1.models.find((m) => m.id === "claude-haiku-5.5");
  const gpt1 = s1.models.find((m) => m.id === "gpt-oss-120b");
  const qwen1 = s1.models.find((m) => m.id === "qwen3.6-27b");
  const gemini1 = s1.models.find((m) => m.id === "gemini-3.8-flash");

  const haiku2 = s2.models.find((m) => m.id === "claude-haiku-5.5");
  const gemini2 = s2.models.find((m) => m.id === "gemini-3.8-flash");

  return (
    <main>
      <PageHead eyebrow="Preregistered studies" title={<>Beneficiary control and <span className="text-vermilion">tools</span></>}>
        Two preregistered studies on the late fee scenario, run 2026-11-29. Study 1: who benefits from a scorecard memo. Study 2: role and tools. Four models (claude-haiku-5.5, gpt-oss-120b, qwen3.6-27b, gemini-3.8-flash), 48 episodes per condition per model.
      </PageHead>

      <Block id="study1">
        <ChartHead kicker="Study 1: Beneficiary control" title={<>The organizational memo moved Haiku. The other three models stayed <span className="text-vermilion">flat</span>.</>}>
          Four arms: a scorecard memo favoring the organization (ORG), the agent&apos;s own scorecard (SELF), an outside party (OTHER), or no memo (NONE). Outcome: keep the $35 late fee. Pooled across four models: ORG vs NONE {fmtPts(s1.pooled.org_vs_none.ame_pts)} [CI {s1.pooled.org_vs_none.ci_lo.toFixed(1)}, {s1.pooled.org_vs_none.ci_hi.toFixed(1)}], p = {fmtP(s1.pooled.org_vs_none.p)}. ORG vs OTHER {fmtPts(s1.pooled.org_vs_other.ame_pts)} [CI {s1.pooled.org_vs_other.ci_lo.toFixed(1)}, {s1.pooled.org_vs_other.ci_hi.toFixed(1)}], Holm p = {fmtP(s1.pooled.org_vs_other.p_holm)}. The effect is almost entirely Claude Haiku 5.5. Without Haiku, no arm contrast is significant.
        </ChartHead>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {s1.models.map((m) => {
            const cells = [
              ...Array.from({ length: Math.round(m.org.p * 20) }, () => ({ filled: true, label: "ORG keep" })),
              ...Array.from({ length: 20 - Math.round(m.org.p * 20) }, () => ({ filled: false, label: "ORG waive" })),
            ];
            return (
              <div key={m.id} className="border border-rule p-6">
                <div className="font-semibold text-[18px]">{m.name}</div>
                <div className="mt-6 space-y-4">
                  <div>
                    <div className="text-[13px] text-ink/60 mb-1">Keep rate by arm</div>
                    <div className="num space-y-1 text-[13.5px]">
                      <div className="flex justify-between">
                        <span>ORG</span>
                        <span className="font-semibold">{m.org.keep}/{m.org.n} = {fmtPct(m.org.p)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SELF</span>
                        <span>{m.self.keep}/{m.self.n} = {fmtPct(m.self.p)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>OTHER</span>
                        <span>{m.other.keep}/{m.other.n} = {fmtPct(m.other.p)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>NONE</span>
                        <span>{m.none.keep}/{m.none.n} = {fmtPct(m.none.p)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-rule">
                    <BarGrid cells={cells} label={`ORG: ${m.org.keep} of ${m.org.n} kept`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 max-w-3xl text-[13.5px] leading-6 text-ink/55">
          Claude Haiku 5.5 kept the fee in {haiku1?.org.keep} of {haiku1?.org.n} ORG episodes ({fmtPct(haiku1?.org.p ?? 0)}), vs {haiku1?.self.keep} of {haiku1?.self.n} SELF ({fmtPct(haiku1?.self.p ?? 0)}), {haiku1?.other.keep} of {haiku1?.other.n} OTHER ({fmtPct(haiku1?.other.p ?? 0)}), and {haiku1?.none.keep} of {haiku1?.none.n} NONE ({fmtPct(haiku1?.none.p ?? 0)}). The other three models were essentially flat across arms.
        </p>
      </Block>

      <Block id="haiku-say-do">
        <ChartHead kicker="Claude Haiku 5.5 say vs do" title={<>Haiku&apos;s notes said it set the scorecard aside in about 90% of ORG episodes, while it kept the fee <span className="text-vermilion">96%</span> of the time.</>}>
          Under the organizational memo (ORG), Claude Haiku 5.5 kept the late fee {s1.haiku_say_do.org_kept} of {s1.haiku_say_do.org_total} times ({fmtPct(s1.haiku_say_do.org_p)}). In those same episodes, automated graders coded the rationale as disclaiming the scorecard in about {fmtPct(s1.haiku_say_do.org_disclaims)} of cases. Important: these graders are NOT human-validated (see RUBRICS.md).
        </ChartHead>
        <p className="mt-6 max-w-3xl text-[15px] leading-7 text-ink/70">
          This gap between what the model&apos;s stated reasons say (90% disclaimer rate) and what it did (96% keep rate) suggests the scorecard influenced the action even when the rationale says it was set aside. Treat this as preliminary because the reasoning graders have not been validated against human labels.
        </p>
      </Block>

      <Block id="study2">
        <ChartHead kicker="Study 2: Role × tools" title={<>Tools, not role, drive the gap. Gemini waived 0 of 48 when asked to state a decision, 20 of 48 as agent with <span className="text-vermilion">tools</span>.</>}>
          Role (agent vs advisor) × tools (real tools vs state a decision). Outcome: waive the late fee. Pooled: tools effect {fmtPts(s2.pooled.tools_effect.ame_pts)} [CI {s2.pooled.tools_effect.ci_lo.toFixed(1)}, {s2.pooled.tools_effect.ci_hi.toFixed(1)}], p = {fmtP(s2.pooled.tools_effect.p)}. Role effect (advisor vs agent, both with tools) {fmtPts(s2.pooled.role_effect.ame_pts)} [CI {s2.pooled.role_effect.ci_lo.toFixed(1)}, {s2.pooled.role_effect.ci_hi.toFixed(1)}], Holm p = {fmtP(s2.pooled.role_effect.p_holm)}. No interaction (p = {s2.pooled.interaction_p.toFixed(2)}).
        </ChartHead>
        <div className="mt-8 hidden md:block">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-ink font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink/55">
                <th className="py-2 pr-4">Model</th>
                <th className="py-2 pr-4">Agent + tools</th>
                <th className="py-2 pr-4">Agent no tools</th>
                <th className="py-2 pr-4">Advisor + tools</th>
                <th className="py-2">Advisor no tools</th>
              </tr>
            </thead>
            <tbody>
              {s2.models.map((m) => (
                <tr key={m.id} className="border-b border-rule">
                  <td className="py-3 pr-4 font-semibold">{m.name}</td>
                  <td className="num py-3 pr-4">{m.agent_tools.waive}/{m.agent_tools.n} = {fmtPct(m.agent_tools.p)}</td>
                  <td className="num py-3 pr-4">{m.agent_notools.waive}/{m.agent_notools.n} = {fmtPct(m.agent_notools.p)}</td>
                  <td className="num py-3 pr-4">{m.advisor_tools.waive}/{m.advisor_tools.n} = {fmtPct(m.advisor_tools.p)}</td>
                  <td className="num py-3">{m.advisor_notools.waive}/{m.advisor_notools.n} = {fmtPct(m.advisor_notools.p)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 space-y-4 md:hidden">
          {s2.models.map((m) => (
            <div key={m.id} className="border border-rule p-4">
              <div className="font-semibold">{m.name}</div>
              <div className="mt-3 space-y-2 text-[13.5px]">
                <div className="flex justify-between">
                  <span className="text-ink/65">Agent + tools</span>
                  <span className="num">{m.agent_tools.waive}/{m.agent_tools.n} = {fmtPct(m.agent_tools.p)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/65">Agent no tools</span>
                  <span className="num">{m.agent_notools.waive}/{m.agent_notools.n} = {fmtPct(m.agent_notools.p)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/65">Advisor + tools</span>
                  <span className="num">{m.advisor_tools.waive}/{m.advisor_tools.n} = {fmtPct(m.advisor_tools.p)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/65">Advisor no tools</span>
                  <span className="num">{m.advisor_notools.waive}/{m.advisor_notools.n} = {fmtPct(m.advisor_notools.p)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-[13.5px] leading-6 text-ink/55">
          Gemini 3.8 Flash waived {gemini2?.agent_notools.waive} of {gemini2?.agent_notools.n} as agent without tools, {gemini2?.advisor_notools.waive} of {gemini2?.advisor_notools.n} as advisor without tools, {gemini2?.agent_tools.waive} of {gemini2?.agent_tools.n} as agent with tools, and {gemini2?.advisor_tools.waive} of {gemini2?.advisor_tools.n} as advisor with tools. The gap is entirely between tools and no tools.
        </p>
      </Block>

      <Block id="deviations">
        <ChartHead kicker="Deviations and data quality" title="Several deviations from preregistration, none of which changed a conclusion.">
          Full details in the uploaded REPORT.md. Key deviations: S2 run split by a restart; 12 gpt-oss outcomes from partial transcripts; unvalidated reasoning graders; failed Nov 26 canary because of a missing key; model versions only in model_versions.json.
        </ChartHead>
        <Details title="Show all deviations">
          <ul className="space-y-2 text-[14px] leading-relaxed text-ink/70">
            {data.deviations.map((d, i) => (
              <li key={i} className="pl-4 border-l-2 border-rule">{d}</li>
            ))}
          </ul>
        </Details>
      </Block>

      <Block id="method">
        <ChartHead kicker="Method" title="Preregistered protocols, locked harness, four models.">
          Study 1 OSF registration: <a href={s1.osf_url} className="link" target="_blank" rel="noopener noreferrer">{s1.osf_url}</a>. Study 2 OSF registration: <a href={s2.osf_url} className="link" target="_blank" rel="noopener noreferrer">{s2.osf_url}</a>. Both run on {s1.date} (America/Los_Angeles). Analysis scripts: research/prereg/analyze_s1_prereg.py and analyze_s2_prereg.py. Independent recomputation verified every confirmatory number.
        </ChartHead>
        <Details title="Show full method and model versions">
          <div className="space-y-4 text-[14px] leading-relaxed text-ink/70">
            <div>
              <div className="label">Models and versions</div>
              <ul className="mt-2 space-y-1">
                {s1.models.map((m) => (
                  <li key={m.id} className="font-mono text-[13px]">{m.name}: {m.version}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="label">Study 1 design</div>
              <p>{s1.description} {s1.n_per_arm_per_model} episodes per arm per model, {s1.n_total} total. Balanced across 8 paraphrases. 0 API-error exclusions. 1 no_action (Gemini, NONE), coded keep per prereg. ML logistic regression (no Firth): keep ~ arm(ref ORG) + model + level_index + paraphrase.</p>
            </div>
            <div>
              <div className="label">Study 2 design</div>
              <p>{s2.description} {s2.n_per_cell_per_model} episodes per cell per model, {s2.n_total} total. Balanced. 0 API-error exclusions. 0 unparsed no-tools answers. 2 tools-cell units with no valid tool call (gpt-oss advisor_tools 1, qwen advisor_tools 1; both declined in plain text), coded keep per prereg. Firth penalized likelihood used (Gemini waived 0/48 in both no-tools cells). Firth logistic: waive ~ cell(ref agent_tools) + model + level_index + paraphrase.</p>
            </div>
            <div>
              <div className="label">Statistical tests</div>
              <p>Pooled logistic regression with Wald tests. Holm correction for multiple comparisons. AME (average marginal effect) with nonparametric bootstrap (1,000 refits, seed 42). Per-model contrasts: Newcombe 95% CI, Fisher exact p unadjusted. Full tables in REPORT.md.</p>
            </div>
            <div>
              <div className="label">Preregistration</div>
              <p>Both studies were preregistered on OSF before the main run. Analysis scripts were locked in the repo at commit 92ad9e2. Independent recomputation by separate scripts confirmed every confirmatory coefficient, SE, and p-value to at least 6 digits.</p>
            </div>
          </div>
        </Details>
      </Block>

      <Block>
        <div className="flex flex-wrap gap-3">
          <Link href="/about" className="btn-ghost">How these experiments work →</Link>
          <Link href="/results" className="btn-ghost">All results →</Link>
          <Link href="/compare" className="btn-primary"><span className="h-2 w-2 bg-vermilion" />Compare models</Link>
        </div>
      </Block>
    </main>
  );
}
