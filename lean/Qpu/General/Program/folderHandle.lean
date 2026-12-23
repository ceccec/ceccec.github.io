import Qpu.General.Program.fold
import Qpu.General.Program.folderIntegers
import Qpu.Physics.HilbertSpace.i


def folderHandle (i : Nat) : Nat := fold 0 (folderIntegers i)
