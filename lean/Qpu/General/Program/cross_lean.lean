import Qpu.General.MlDsa.k
import Qpu.General.Program.closedMark
import Qpu.General.Program.folderHandle
import Qpu.General.Program.ofFamily
import Qpu.General.Program.ofFolder
import Qpu.General.Program.programHandle
import Qpu.General.Program.rotN
import Qpu.General.Program.schema
import Qpu.General.Program.waveHz
import Qpu.General.Program.witnessFaces
import Qpu.General.Program.witnessSquares
import Qpu.General.Program.witnessTriangles
import Qpu.General.Sha2
import Qpu.Physics.HilbertSpace.i

theorem cross_lean :
    witnessSquares = 6 ∧ witnessTriangles = 8 ∧ witnessFaces = 14 ∧
    (List.range 6).all (fun k => rotN (10 - (k + 1)) (rotN (k + 1) schema) == schema) = true ∧
    (List.range 16).all (fun d => 15 - (15 - d) == d) = true ∧
    (List.range 14).all (fun i =>
      let p := ofFolder i (folderHandle i)
      p.next == closedMark && p.hz == waveHz && p.handle == folderHandle i) = true ∧
    (List.range 19).all (fun i =>
      let p := ofFamily i (programHandle i)
      p.hz == waveHz && (step p).handle == programHandle i && rotN 10 p.program == schema) = true := by decide
