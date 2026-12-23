import Qpu.General.Movie.served
import Qpu.General.Textbook.textbook_repair_live_sla

/-- textbook_repair_live_sla reflected by its shape (examples: audit-repair) -/
@[reflection] theorem textbook_repair_live_sla_reflected (served failed requests : Nat) (h : served + failed = requests) (h0 : failed = 0) (σ : Nat) : σ - (requests) = σ - (served) := congrArg (σ - ·) (Eq.symm (textbook_repair_live_sla served failed requests h h0))
