import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_gravity_torus_sigma

/-- the contrapositive of textbook_gravity_torus_sigma (examples: clay-reflection) -/
@[reflection] theorem textbook_gravity_torus_sigma_contrapositive (n x c : Nat) : ¬ (n - (n - x) = x ∧ (c + c) - c = c) → ¬ ((x ≤ n)) := fun hc hh => hc (textbook_gravity_torus_sigma n x c hh)
