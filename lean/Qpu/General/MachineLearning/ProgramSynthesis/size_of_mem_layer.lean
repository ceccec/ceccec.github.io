import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumProcessor.Layers.layer

namespace Qpu.ProgramSynthesis

theorem size_of_mem_layer {k : Nat} {prev : List Expr} {e : Expr} (h : e ∈ layer k prev) :
    size e = k + 1 := by
  simp only [layer, List.mem_append, List.mem_cons, List.mem_flatMap] at h
  rcases h with h | h | ⟨a, _, b, _, h⟩
  · by_cases hk : k = 0
    · simp [hk] at h; subst h; simp [size, hk]
    · simp [hk] at h
  · subst h; rfl
  · by_cases hab : size a + size b = k
    · simp [hab] at h
      rcases h with h | h <;> subst h <;> simp only [size] <;> omega
    · simp [hab] at h

end Qpu.ProgramSynthesis
