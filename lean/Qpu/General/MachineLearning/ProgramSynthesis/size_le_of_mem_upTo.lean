import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.size_of_mem_layer
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "program_space_bounded" (half): everything enumerated at bound `k` has size `≤ k`. -/
theorem size_le_of_mem_upTo : ∀ {k : Nat} {e : Expr}, e ∈ upTo k → size e ≤ k
  | 0, _, h => by simp [upTo] at h
  | k + 1, e, h => by
    rw [upTo, List.mem_append] at h
    rcases h with h | h
    · exact Nat.le_succ_of_le (size_le_of_mem_upTo h)
    · exact Nat.le_of_eq (size_of_mem_layer h)

end Qpu.ProgramSynthesis
