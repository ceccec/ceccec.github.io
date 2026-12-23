import Qpu.General.MlDsa.k

/-- Grover's quadratic speedup: an unstructured search space of N = 2^(2k) items takes √N = 2^k iterations, √(2^(2k)) = 2^k (√256 = 16 for k = 4). From Mathlib's `pow_mul'` and `Nat.sqrt_eq'` (examples: clay-register) -/
theorem textbook_grover_search (k : Nat) : Nat.sqrt (2 ^ (2 * k)) = 2 ^ k := by
  rw [pow_mul', Nat.sqrt_eq']
