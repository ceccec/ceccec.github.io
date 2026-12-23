import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

theorem choose_pascal (n k : Nat) : choose (n + 1) (k + 1) = choose n (k + 1) + choose n k := rfl
