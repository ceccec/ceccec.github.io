import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_sound
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- The synthesiser's answer survives propagation of the whole spec. -/
theorem synth_mem_propagate {k : Nat} {s : Spec} {e : Expr} (h : synth k s = some e) :
    e ∈ propagate s (upTo k) :=
  mem_propagate.mpr ⟨List.mem_of_find?_eq_some h, synth_sound h⟩

end Qpu.ProgramSynthesis
