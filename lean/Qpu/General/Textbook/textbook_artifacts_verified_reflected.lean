import Qpu.General.Textbook.textbook_artifacts_verified

/-- textbook_artifacts_verified reflected by its shape (examples: seal-artifacts) -/
@[reflection] theorem textbook_artifacts_verified_reflected (verified mismatched unreached total : ℕ) (h : verified + mismatched + unreached = total) (hm : mismatched = 0) : (verified) = (total - unreached) := Eq.symm (textbook_artifacts_verified verified mismatched unreached total h hm)
