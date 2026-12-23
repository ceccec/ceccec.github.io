import Qpu.General.Program.familyCount
import Qpu.General.Program.noneNext
import Qpu.Physics.HilbertSpace.i


def familyNext (i : Nat) : Nat :=
  if i + 1 < familyCount then i + 1 else noneNext
