import Qpu.General.Koblitz.k283_step_0
import Qpu.General.Koblitz.k283_step_1
import Qpu.General.Koblitz.k283_step_2
import Qpu.General.Koblitz.k283_step_3
import Qpu.General.Koblitz.k283_step_4
import Qpu.General.Koblitz.k283_step_5
import Qpu.General.Koblitz.poly
import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz.sqRun_chain

namespace Koblitz

theorem k283_sq : sqRun (poly [283, 12, 7, 5, 0]) 2 283 = 2 := by
  have c1 := sqRun_chain k283_step_0 k283_step_1
  have c2 := sqRun_chain c1 k283_step_2
  have c3 := sqRun_chain c2 k283_step_3
  have c4 := sqRun_chain c3 k283_step_4
  have c5 := sqRun_chain c4 k283_step_5
  exact c5

end Koblitz
