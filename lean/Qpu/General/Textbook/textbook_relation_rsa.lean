import Qpu.General.Lattice.n

/-- Euler's theorem, the law RSA rests on: x^φ(n) ≡ 1 (mod n) for every x coprime to n, of which the register's shorBase 8 and shorModulus 91 are one case. From Mathlib's `Nat.ModEq.pow_totient` (examples: clay-relation-rsa) -/
theorem textbook_relation_rsa (x n : Nat) (h : x.Coprime n) : x ^ Nat.totient n ≡ 1 [MOD n] := Nat.ModEq.pow_totient h
