import Qpu.General.Lattice.n

/-- the Fibonacci recurrence F(n + 2) = F(n) + F(n + 1) for every n (5 + 8 = 13, 8 + 13 = 21, 13 + 21 = 34). From Mathlib's `Nat.fib_add_two` (examples: clay-register) -/
theorem textbook_fibonacci (n : ℕ) : Nat.fib (n + 2) = Nat.fib n + Nat.fib (n + 1) := Nat.fib_add_two
