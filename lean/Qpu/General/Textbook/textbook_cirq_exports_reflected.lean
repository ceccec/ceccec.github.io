import Qpu.General.Textbook.textbook_cirq_exports

/-- textbook_cirq_exports reflected by its shape, conjunction (examples: quantumlib-cirq) -/
@[reflection] theorem textbook_cirq_exports_reflected (σ : Nat) : (σ - (31) = σ - (7 + 3 + 11 + 10)) ∧ (σ - (17) = σ - (6 + 11)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_cirq_exports).1), congrArg (σ - ·) (Eq.symm (textbook_cirq_exports).2)⟩
