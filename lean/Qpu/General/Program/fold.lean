import Qpu.General.Program.mix


def fold : Nat → List Nat → Nat
  | acc, [] => acc
  | acc, d :: ds => fold (mix acc d) ds
