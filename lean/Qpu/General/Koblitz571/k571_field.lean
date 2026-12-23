import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz.sqRun_chain
import Qpu.General.Koblitz571.f571
import Qpu.General.Koblitz571.k571_step_0
import Qpu.General.Koblitz571.k571_step_1
import Qpu.General.Koblitz571.k571_step_10
import Qpu.General.Koblitz571.k571_step_11
import Qpu.General.Koblitz571.k571_step_2
import Qpu.General.Koblitz571.k571_step_3
import Qpu.General.Koblitz571.k571_step_4
import Qpu.General.Koblitz571.k571_step_5
import Qpu.General.Koblitz571.k571_step_6
import Qpu.General.Koblitz571.k571_step_7
import Qpu.General.Koblitz571.k571_step_8
import Qpu.General.Koblitz571.k571_step_9

namespace Koblitz

/-- The whole squaring check of K-571: the twelve steps composed, 571 squarings of x return x. -/
theorem k571_field : sqRun f571 2 571 = 2 := by
  have c1 := sqRun_chain k571_step_0 k571_step_1
  have c2 := sqRun_chain c1 k571_step_2
  have c3 := sqRun_chain c2 k571_step_3
  have c4 := sqRun_chain c3 k571_step_4
  have c5 := sqRun_chain c4 k571_step_5
  have c6 := sqRun_chain c5 k571_step_6
  have c7 := sqRun_chain c6 k571_step_7
  have c8 := sqRun_chain c7 k571_step_8
  have c9 := sqRun_chain c8 k571_step_9
  have c10 := sqRun_chain c9 k571_step_10
  have c11 := sqRun_chain c10 k571_step_11
  exact c11

end Koblitz
