import Qpu.General.Program.UuidProgram
import Qpu.General.Program.rot1
import Qpu.General.Sha2


def step (p : UuidProgram) : UuidProgram :=
  { p with program := rot1 p.program }
