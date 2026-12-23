import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.size_pos
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumProcessor.Layers.layer

namespace Qpu.ProgramSynthesis

/-- Sketch "program_space_bounded" (other half) and "enumeration_complete": the finite list
`upTo k` contains every program of size `≤ k`. -/
theorem mem_upTo_of_size_le : ∀ {k : Nat} (e : Expr), size e ≤ k → e ∈ upTo k
  | 0, e, h => absurd h (Nat.not_le_of_lt (size_pos e))
  | k + 1, e, h => by
    rw [upTo, List.mem_append]
    rcases Nat.lt_or_eq_of_le h with hlt | heq
    · exact Or.inl (mem_upTo_of_size_le e (Nat.le_of_lt_succ hlt))
    · right
      simp only [layer, List.mem_append, List.mem_cons, List.mem_flatMap]
      cases e with
      | lit c =>
        right; left
        simp only [size] at heq
        have : c = k := by omega
        subst this; rfl
      | var =>
        left
        simp only [size] at heq
        have hk : k = 0 := by omega
        simp [hk]
      | add a b =>
        right; right
        simp only [size] at heq
        have hab : size a + size b = k := by omega
        refine ⟨a, mem_upTo_of_size_le a (by omega), b, mem_upTo_of_size_le b (by omega), ?_⟩
        simp [hab]
      | mul a b =>
        right; right
        simp only [size] at heq
        have hab : size a + size b = k := by omega
        refine ⟨a, mem_upTo_of_size_le a (by omega), b, mem_upTo_of_size_le b (by omega), ?_⟩
        simp [hab]

end Qpu.ProgramSynthesis
