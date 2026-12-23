import Qpu.General.Program.closedMark
import Qpu.General.Program.folderHandle
import Qpu.General.Program.ofFolder
import Qpu.General.Program.rotN
import Qpu.General.Program.schema
import Qpu.General.Program.waveHz
import Qpu.General.Sha2
import Qpu.Physics.HilbertSpace.i

theorem close_returns :
    (List.range 14).all (fun i =>
      let p := ofFolder i (folderHandle i)
      (rotN 10 p.program == schema) &&
      ((step p).handle == folderHandle i) &&
      ((step p).hz == waveHz) &&
      ((step p).family == i) &&
      ((step p).next == closedMark) &&
      (p.program == schema)) = true ∧
    rotN 1 schema = [1, 1, 1, 1, 0, 2, 2, 3, 1, 0] := by decide
