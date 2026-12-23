import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_impossible_trapdoor

/-- the contrapositive of textbook_impossible_trapdoor (examples: algorithm-impossible-create, algorithm-impossible-decode) -/
@[reflection] theorem textbook_impossible_trapdoor_contrapositive (a b : Nat) : ¬ ((a - b) * (a + b) = a ^ 2 - b ^ 2 ∧ 2 * a - (a - b) = a + b) → ¬ ((b ≤ a)) := fun hc hh => hc (textbook_impossible_trapdoor a b hh)
