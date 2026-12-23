import Qpu.General.Lattice.n
import Qpu.General.Program.rot1


def rotN : Nat → List Nat → List Nat
  | 0, xs => xs
  | n + 1, xs => rotN n (rot1 xs)
