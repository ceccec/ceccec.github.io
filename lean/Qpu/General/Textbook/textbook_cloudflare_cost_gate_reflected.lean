import Qpu.General.Sha3.rate
import Qpu.General.Textbook.textbook_cloudflare_cost_gate

/-- textbook_cloudflare_cost_gate reflected by its shape (examples: apis-cost-lead-run, apis-cost-sampled, apis-zone-counts) -/
@[reflection] theorem textbook_cloudflare_cost_gate_reflected (used included rate : ℕ) (h : used ≤ included) : (0) = ((used - included) * rate) := Eq.symm (textbook_cloudflare_cost_gate used included rate h)
