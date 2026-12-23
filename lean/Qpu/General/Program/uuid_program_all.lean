import Qpu.General.Program.familyNext
import Qpu.General.Program.pitchHz
import Qpu.General.Program.rotN
import Qpu.General.Program.schema
import Qpu.General.Program.waveHz

theorem uuid_program_all :
    schema.length = 10 ∧
    rotN 10 schema = schema ∧
    familyNames.length = 19 ∧
    familyNext 0 = 1 ∧
    familyNext 18 = 65535 ∧
    pitchHz - waveHz = 8 ∧
    7 + 2 = 9 ∧
    256 / 2 = 128 := by decide
