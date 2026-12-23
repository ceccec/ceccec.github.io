import Qpu.General.Program.familyNext
import Qpu.General.Program.schema
import Qpu.General.Program.waveHz
import Qpu.General.Program.witnessFaces
import Qpu.General.Program.witnessSquares
import Qpu.General.Program.witnessTriangles
import Qpu.Physics.HilbertSpace.i


def programIntegers (i : Nat) : List Nat :=
  schema ++ [i, waveHz, familyNext i, witnessSquares, witnessTriangles, witnessFaces]
