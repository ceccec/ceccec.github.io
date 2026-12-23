import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.holes
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.skeleton
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Size law for filling. -/
theorem size_fill (sk : Sketch) (e : Expr) : size (fill sk e) = skeleton sk + holes sk * size e := by
  induction sk with
  | hole => simp [fill, holes, skeleton]
  | lit c => simp [fill, holes, skeleton, size]
  | var => simp [fill, holes, skeleton, size]
  | add a b iha ihb =>
    simp only [fill, holes, skeleton, size, iha, ihb, Nat.add_mul]
    omega
  | mul a b iha ihb =>
    simp only [fill, holes, skeleton, size, iha, ihb, Nat.add_mul]
    omega

end Qpu.ProgramSynthesis
