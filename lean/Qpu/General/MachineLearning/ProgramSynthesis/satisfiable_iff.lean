import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiable
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_complete
import Qpu.General.MachineLearning.ProgramSynthesis.synth_size
import Qpu.General.MachineLearning.ProgramSynthesis.synth_sound
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "constraints_satisfiable" / "repair_patch_exists": bounded satisfiability is decided
exactly by running the synthesiser. -/
theorem satisfiable_iff (k : Nat) (s : Spec) :
    satisfiable k s = true ↔ ∃ e, size e ≤ k ∧ satisfies e s := by
  constructor
  · intro h
    cases hs : synth k s with
    | none => simp [satisfiable, hs] at h
    | some e => exact ⟨e, synth_size hs, synth_sound hs⟩
  · rintro ⟨e, hk, he⟩
    obtain ⟨e', he'⟩ := synth_complete he hk
    simp [satisfiable, he']

end Qpu.ProgramSynthesis
