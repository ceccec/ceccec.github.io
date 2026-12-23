import Qpu.General.Program.rotN
import Qpu.General.Program.schema

theorem program_rotates : rotN 1 schema = [1, 1, 1, 1, 0, 2, 2, 3, 1, 0] := by decide
