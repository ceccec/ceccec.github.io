import Qpu.General.Program.familyNames
import Qpu.General.Program.familyNext
import Qpu.Physics.HilbertSpace.i

theorem uuid_families :
    familyNames.length = 19 ∧
    familyNames[0]? = some "Annealing" ∧
    familyNames[18]? = some "Surfacecode" ∧
    (List.range 18).all (fun i => familyNext i == i + 1) = true ∧
    familyNext 18 = 65535 := by decide
