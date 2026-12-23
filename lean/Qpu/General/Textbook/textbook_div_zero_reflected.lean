import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_div_zero

/-- textbook_div_zero reflected by its shape (examples: match-div-zero) -/
@[reflection] theorem textbook_div_zero_reflected (x : Nat) (z : Int) (q : ℚ) (σ : Nat) : (σ - (0) = σ - (x / 0)) ∧ (σ - (x) = σ - (x % 0)) ∧ ((0) = (z / 0)) ∧ ((0) = (q / 0)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_div_zero x z q).1), congrArg (σ - ·) (Eq.symm (textbook_div_zero x z q).2.1), Eq.symm (textbook_div_zero x z q).2.2.1, Eq.symm (textbook_div_zero x z q).2.2.2⟩
