import Qpu.General.Textbook.textbook_cvss_bounded

/-- textbook_cvss_bounded reflected by its shape (examples: ) -/
@[reflection] theorem textbook_cvss_bounded_reflected (s : Nat) : (s ≤ 100) ↔ (s ∈ Finset.range 101) := Iff.symm (textbook_cvss_bounded s)
