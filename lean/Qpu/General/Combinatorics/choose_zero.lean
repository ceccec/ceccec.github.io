import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.n

theorem choose_zero (n : Nat) : choose n 0 = 1 := by cases n <;> rfl
