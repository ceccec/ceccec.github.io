import Qpu.General.Lattice.handle
import Qpu.General.Lattice.next
import Qpu.General.Program.UuidProgram
import Qpu.General.Program.familyNext
import Qpu.General.Program.schema
import Qpu.General.Program.waveHz
import Qpu.Physics.HilbertSpace.i


def ofFamily (i handle : Nat) : UuidProgram :=
  { handle, program := schema, family := i, hz := waveHz, next := familyNext i }
