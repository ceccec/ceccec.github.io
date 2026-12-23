import Qpu.General.Textbook.textbook_physical_evidence

/-- textbook_physical_evidence reflected by its shape (examples: validate-physical-measured, validate-physical-unmeasured, verify-evidence, verify-evidence-crypto) -/
@[reflection] theorem textbook_physical_evidence_reflected {α : Type} [Lattice α] [OrderTop α] (identified read : α) (h : identified ⊓ read = ⊤) : ((⊤) = (identified)) ∧ ((⊤) = (read)) := ⟨Eq.symm (textbook_physical_evidence identified read h).1, Eq.symm (textbook_physical_evidence identified read h).2⟩
