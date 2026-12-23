import Qpu.General.Program.fold
import Qpu.General.Program.programIntegers
import Qpu.Physics.HilbertSpace.i


def programHandle (i : Nat) : Nat := fold 0 (programIntegers i)
