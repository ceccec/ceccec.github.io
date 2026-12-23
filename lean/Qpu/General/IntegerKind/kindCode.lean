import Qpu.General.IntegerKind.isFermat
import Qpu.General.IntegerKind.isMersenne
import Qpu.General.IntegerKind.semiprimeWitness
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed


/-- The route an integer's own form declares, coded by the register and ordered where the forms overlap. -/
def kindCode (m : Nat) : Nat :=
  if isFermat m then n else if isMersenne m then coins else if m == semiprimeWitness then hexbit else seed - seed
