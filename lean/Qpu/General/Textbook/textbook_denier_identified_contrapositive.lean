import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.Textbook.textbook_denier_identified

/-- the contrapositive of textbook_denier_identified (examples: legal-court-denier) -/
@[reflection] theorem textbook_denier_identified_contrapositive (code : Nat) : ¬ (code - 400 + 400 = code) → ¬ ((400 ≤ code)) := fun hc hh => hc (textbook_denier_identified code hh)
