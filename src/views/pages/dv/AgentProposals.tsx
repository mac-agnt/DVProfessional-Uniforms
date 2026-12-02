import { Btn, Card, Chip } from "../../../components/ui";
import { decide, rebalance, setSuggestion, useDV } from "../../../dv/store";
import type { AgentSuggestion } from "../../../dv/types";
import { AgentTag, openRecord, toast } from "./parts";

/* What each of the six DVProfessional agents proposes, laid out the same way every
   time: what triggered it, what it read, what it proposes, who has to say yes, and
   the evidence. Nothing an agent proposes runs without that yes. Shown under
   Agents › Approvals. */

const LABEL: Record<string, string> = {
  "open-merriwell": "Open the order",
  rebalance: "Move the work",
  "open-kilcarra": "Open the proposal",
  "approve-a3": "Approve the PO",
  "open-portal": "Open the portal",
  "open-brief": "Open the brief",
};

export default function AgentProposals({ v }: { v: any }) {
  const s = useDV();
  const run = (x: AgentSuggestion) => {
    switch (x.action) {
      case "open-merriwell":
        v.dv?.nav("Desk", "inbox", { kind: "comm", id: "cm-mw-0812" });
        return;
      case "open-kilcarra":
        v.dv?.nav("Sales", "builder", { kind: "opp", id: "OPP-2211" });
        return;
      case "rebalance": {
        const r = rebalance("res-alt", 1);
        setSuggestion(x.id, "Done", r.moved.length ? `Moved ${r.hours}h: ${r.moved.join(", ")}. No client date changed.` : "Nothing needed moving.");
        toast(r.moved.length ? `Moved ${r.hours} hours. No client date changed.` : "Nothing needed moving.");
        return;
      }
      case "approve-a3":
        decide("a3", true);
        setSuggestion(x.id, "Done", "PO-6121 approved by Charlie (simulated).");
        toast("PO-6121 approved (simulated). Nothing sent to the mill until Laya places it.");
        return;
      case "open-portal":
        window.open("/portal", "_blank", "noopener");
        return;
      case "open-brief":
        ([...(v.side?.top || [])] as { key: string; go: () => void }[]).find((r) => r.key === "Brief")?.go();
        return;
    }
  };
  return (
    <section className="dv-page" aria-label="Agent proposals">
      <h2 className="dv-h4 dv-section">Agent proposals</h2>
      <p className="dv-note">Each of the six agents shows what triggered it, what it read and what it proposes. Nothing runs until the person named says yes.</p>
      <div className="dv-props">
        {s.suggestions.map((x) => (
          <Card key={x.id} className="dv-prop">
            <div className="dv-row-gap">
              <AgentTag id={x.agent} state={x.state === "Done" ? "complete" : x.state === "Dismissed" ? "idle" : "attention"} />
              <Chip tone={x.state === "Done" ? "ok" : x.state === "Dismissed" ? "neutral" : "warn"} dot>
                {x.state}
              </Chip>
            </div>
            <dl className="dv-kv">
              <dt>Trigger</dt>
              <dd>{x.trigger}</dd>
              <dt>Read</dt>
              <dd>{x.input}</dd>
              <dt>Proposes</dt>
              <dd>
                <b>{x.proposal}</b>
              </dd>
              <dt>Approval</dt>
              <dd>{x.approval}</dd>
              {x.result && (
                <>
                  <dt>Result</dt>
                  <dd>{x.result}</dd>
                </>
              )}
              <dt>Evidence</dt>
              <dd className="dv-row-gap">
                {x.evidence.map((e) => (
                  <button key={e.kind + e.id} type="button" className="dv-ref" onClick={() => openRecord(e.kind, e.id)}>
                    {e.label}
                  </button>
                ))}
              </dd>
            </dl>
            {x.state === "Proposed" && (
              <div className="dv-row-gap">
                <Btn size="sm" variant="solid" onClick={() => run(x)}>
                  {LABEL[x.action] || "Open"}
                </Btn>
                <Btn size="sm" variant="ghost" onClick={() => setSuggestion(x.id, "Dismissed")}>
                  Dismiss
                </Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
