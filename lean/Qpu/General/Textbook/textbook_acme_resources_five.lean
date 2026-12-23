
/-- every resource a client needs of an ACME directory is in it exactly when none of the needed is missing (RFC 8555 names five: newNonce, newAccount, newOrder, revokeCert, keyChange). From Mathlib's `Finset.sdiff_eq_empty_iff_subset` (examples: attest-read-chain) -/
theorem textbook_acme_resources_five {α : Type*} [DecidableEq α] (needed directory : Finset α) : needed \ directory = ∅ ↔ needed ⊆ directory := Finset.sdiff_eq_empty_iff_subset
