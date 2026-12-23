import Qpu.General.Program.familyNext
import Qpu.General.Program.ofFamily
import Qpu.General.Program.rotN
import Qpu.General.Program.schema
import Qpu.General.Sha2
import Qpu.Physics.HilbertSpace.i

theorem uuid_programs :
    (List.range 19).all (fun i =>
      let p := ofFamily i 0
      (rotN 10 p.program == p.program) &&
      ((step p).handle == p.handle) &&
      ((step p).hz == 432) &&
      ((step p).family == i) &&
      ((step p).next == familyNext i) &&
      (p.program == schema)) = true := by decide
