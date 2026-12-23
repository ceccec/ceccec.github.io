import Qpu.General.Sha3.b

/-- a certificate issued on day a and expiring on day b is valid at most L days (L = 398, CA/Browser Forum baseline requirements) exactly when b ≤ a + L. From Mathlib's `tsub_le_iff_left`, through the instance `Nat.instOrderedSub` (examples: attest-read) -/
theorem textbook_cert_validity_bound (a b L : Nat) : b - a ≤ L ↔ b ≤ a + L := tsub_le_iff_left
