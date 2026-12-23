import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MachineLearning.CausalInference.sum_le_mul_length

namespace Qpu.CausalInference

/-- Theorem 25 (ATE bound). With outcomes in `[0, ymax]`, the difference of the treated and
control means is at most `ymax` in absolute value; stated without division as
`ΣT·|C| ≤ ΣC·|T| + ymax·|T|·|C|` and symmetrically. -/
theorem ate_bounded (s : Study) (hb : s.bounded) :
    s.sumY s.treated * s.control.length ≤
        s.sumY s.control * s.treated.length + s.ymax * s.treated.length * s.control.length ∧
    s.sumY s.control * s.treated.length ≤
        s.sumY s.treated * s.control.length + s.ymax * s.treated.length * s.control.length := by
  have h1 : s.sumY s.treated ≤ s.ymax * s.treated.length :=
    sum_le_mul_length s.y s.ymax _ (fun u hu => hb u (List.mem_filter.mp hu).1)
  have h2 : s.sumY s.control ≤ s.ymax * s.control.length :=
    sum_le_mul_length s.y s.ymax _ (fun u hu => hb u (List.mem_filter.mp hu).1)
  constructor
  · exact Nat.le_trans (Nat.mul_le_mul_right _ h1) (Nat.le_add_left _ _)
  · have h3 : s.sumY s.control * s.treated.length ≤ s.ymax * s.treated.length * s.control.length := by
      rw [Nat.mul_right_comm]
      exact Nat.mul_le_mul_right _ h2
    exact Nat.le_trans h3 (Nat.le_add_left _ _)

end Qpu.CausalInference
