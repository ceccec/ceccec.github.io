
/-- now is within the validity of a certificate exactly when it is not before notBefore and not after notAfter: membership of the closed interval between them. From Mathlib's `Set.mem_Icc` (examples: attest-read) -/
theorem textbook_now_within_validity (notBefore notAfter now : ℕ) : now ∈ Set.Icc notBefore notAfter ↔ notBefore ≤ now ∧ now ≤ notAfter := Set.mem_Icc
