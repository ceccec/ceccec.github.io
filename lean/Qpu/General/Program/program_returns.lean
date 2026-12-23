import Qpu.General.Program.rotN
import Qpu.General.Program.schema

theorem program_returns : rotN 10 schema = schema ∧ schema.length = 10 := by decide
