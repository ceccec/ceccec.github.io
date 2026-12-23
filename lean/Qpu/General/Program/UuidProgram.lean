import Qpu.General.Lattice.handle
import Qpu.General.Lattice.next


structure UuidProgram where
  handle : Nat
  program : List Nat
  family : Nat
  hz : Nat
  next : Nat
