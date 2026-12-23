import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- Pascal's rule, the defining recurrence of the binomial coefficient: C(n + 1, k + 1) = C(n, k) + C(n, k + 1) (C(8,3) = 56 = 21 + 35, C(8,2) = 28 = 7 + 21, C(7,3) = 35 = 15 + 20), the textbook meaning of the 22 clay relations choose a b = choose a b. From Mathlib's `Nat.choose_succ_succ` (examples: clay-register) -/
theorem textbook_pascal_rule (n k : Nat) : Nat.choose (n + 1) (k + 1) = Nat.choose n k + Nat.choose n (k + 1) := Nat.choose_succ_succ n k
