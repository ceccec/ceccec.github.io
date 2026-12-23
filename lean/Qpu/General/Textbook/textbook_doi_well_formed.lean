import Qpu.General.Sha3.suffix

/-- a DOI is the prefix 10. and a registrant of four digits or more, a slash and a suffix that is not empty (ISO 26324), so it has nine characters at least. From Mathlib's `add_le_add`, `add_le_add_right` and `le_rfl`, through the instances `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `covariant_swap_add_of_covariant_add` (examples: none yet) -/
theorem textbook_doi_well_formed (registrant suffix : ℕ) (hr : 4 ≤ registrant) (hs : 1 ≤ suffix) : 3 + 4 + 1 + 1 ≤ 3 + registrant + 1 + suffix := add_le_add (add_le_add (add_le_add_right hr 3) le_rfl) hs
