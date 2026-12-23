import Qpu.General.Lattice.n

/-- the APIs the client requests over HTTP and the one more it reads itself are one more than the requested: |Option A| = |A| + 1. From Mathlib's `Fintype.card_option` and `Fintype.card_fin` (examples: attest-plan) -/
theorem textbook_attest_requests (n : Nat) : Fintype.card (Option (Fin n)) = n + 1 := by
  rw [Fintype.card_option, Fintype.card_fin]
