import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MachineLearning.CausalInference.length_filter_partition

namespace Qpu.CausalInference

/-- Theorem 24 (SUTVA, one treatment per unit). Every unit is treated or control, never both:
the two groups partition the study. -/
theorem treated_control_partition (s : Study) :
    s.treated.length + s.control.length = s.units.length :=
  length_filter_partition s.treat s.units

end Qpu.CausalInference
