import Qpu.General.Textbook.textbook_involution_decoder

/-- textbook_involution_decoder reflected by its shape, conjunction (examples: ftqc-all) -/
@[reflection] theorem textbook_involution_decoder_reflected (d x : Int) (t : Nat) (σ : Nat) : ((x) = (d - (d - x))) ∧ (σ - (t) = σ - ((2 * t + 1 - 1) / 2)) := ⟨Eq.symm (textbook_involution_decoder d x t).1, congrArg (σ - ·) (Eq.symm (textbook_involution_decoder d x t).2)⟩
