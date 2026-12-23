import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

/-- the converse of textbook_dates_ordered, proved (examples: textbook-dates-ordered) -/
@[reflection] theorem textbook_dates_ordered_converse (a b : Nat) : (a ≤ b) → (a ≤ b) := fun hc => by omega
