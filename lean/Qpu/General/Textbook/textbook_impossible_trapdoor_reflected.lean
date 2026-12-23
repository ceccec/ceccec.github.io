import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_impossible_trapdoor

/-- textbook_impossible_trapdoor reflected by its shape, conjunction (examples: algorithm-impossible-create, algorithm-impossible-decode) -/
@[reflection] theorem textbook_impossible_trapdoor_reflected (a b : Nat) (h : b ≤ a) (σ : Nat) : (σ - (a ^ 2 - b ^ 2) = σ - ((a - b) * (a + b))) ∧ (σ - (a + b) = σ - (2 * a - (a - b))) := ⟨congrArg (σ - ·) (Eq.symm (textbook_impossible_trapdoor a b h).1), congrArg (σ - ·) (Eq.symm (textbook_impossible_trapdoor a b h).2)⟩
