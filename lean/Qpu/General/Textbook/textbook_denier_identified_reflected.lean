import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.Textbook.textbook_denier_identified

/-- textbook_denier_identified reflected by its shape (examples: legal-court-denier) -/
@[reflection] theorem textbook_denier_identified_reflected (code : Nat) (h : 400 ≤ code) (σ : Nat) : σ - (code) = σ - (code - 400 + 400) := congrArg (σ - ·) (Eq.symm (textbook_denier_identified code h))
