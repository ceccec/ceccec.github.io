import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_thermal_time_sigma

/-- the contrapositive of textbook_thermal_time_sigma (examples: clay-reflection) -/
@[reflection] theorem textbook_thermal_time_sigma_contrapositive (n x : Nat) : ¬ (n - (n - x) = x ∧ x + (n - x) = n) → ¬ ((x ≤ n)) := fun hc hh => hc (textbook_thermal_time_sigma n x hh)
