import Qpu.General.Program.witnessFaces
import Qpu.General.Program.witnessSquares
import Qpu.General.Program.witnessTriangles

theorem witnesses_partition : witnessSquares = 6 ∧ witnessTriangles = 8 ∧ witnessFaces = 14 := by decide
