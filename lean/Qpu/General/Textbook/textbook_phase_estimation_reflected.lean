import Qpu.General.Textbook.textbook_phase_estimation

/-- textbook_phase_estimation reflected by its shape (examples: algorithm-phase-estimation) -/
@[reflection] theorem textbook_phase_estimation_reflected {K : Type*} [Field K] {ζ : K} {N m : ℕ} (hζ : IsPrimitiveRoot ζ N) (hm : ¬ N ∣ m) : (0) = (∑ j ∈ Finset.range N, (ζ ^ m) ^ j) := Eq.symm (textbook_phase_estimation hζ hm)
