import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.complete
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Plain synthesis is completion of the bare hole. -/
theorem complete_hole (k : Nat) (s : Spec) : complete k .hole s = synth k s := rfl

end Qpu.ProgramSynthesis
