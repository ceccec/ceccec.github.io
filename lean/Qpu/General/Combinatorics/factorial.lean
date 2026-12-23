import Qpu.General.Lattice.n


/-- `Nat.factorial n` is the factorial of `n`. -/
def factorial : Nat → Nat | 0 => 1 | n + 1 => (n + 1) * factorial n
