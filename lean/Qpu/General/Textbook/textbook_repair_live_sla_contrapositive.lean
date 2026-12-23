import Qpu.General.Movie.served
import Qpu.General.Textbook.textbook_repair_live_sla

/-- the contrapositive of textbook_repair_live_sla (examples: audit-repair) -/
@[reflection] theorem textbook_repair_live_sla_contrapositive (served failed requests : Nat) : ¬ (served = requests) → ¬ ((served + failed = requests) ∧ (failed = 0)) := fun hc hh => hc (textbook_repair_live_sla served failed requests hh.1 hh.2)
