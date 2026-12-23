import Qpu.General.Program.closedMark
import Qpu.General.Program.familyNext
import Qpu.General.Program.folderHandle
import Qpu.General.Program.folderNames
import Qpu.Physics.HilbertSpace.i

theorem families_closed :
    closedMark = 0 ∧
    folderNames.length = 14 ∧
    folderNames[0]? = some "app" ∧
    folderNames[13]? = some "qpu-migrations" ∧
    (List.range 19).all (fun i => (familyNext i == closedMark) = false) = true ∧
    (List.range 14).map folderHandle = [
      0x32b0068e, 0x32c0068e, 0x32d0068e, 0x32e0068e, 0x32f0068e, 0x3300068e, 0x3310068e,
      0x3320068e, 0x3330068e, 0x3340068e, 0x3350068e, 0x3360068e, 0x3370068e, 0x3380068e
    ] := by decide
