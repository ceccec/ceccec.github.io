import Qpu.General.Koblitz.k233_step_0
import Qpu.General.Koblitz.k233_step_1
import Qpu.General.Koblitz.k233_step_2
import Qpu.General.Koblitz.k233_step_3
import Qpu.General.Koblitz.k233_step_4
import Qpu.General.Koblitz.poly
import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz.sqRun_chain

namespace Koblitz

theorem k233_sq : sqRun (poly [233, 74, 0]) 2 233 = 2 := by
  have c1 := sqRun_chain k233_step_0 k233_step_1
  have c2 := sqRun_chain c1 k233_step_2
  have c3 := sqRun_chain c2 k233_step_3
  have c4 := sqRun_chain c3 k233_step_4
  exact c4

end Koblitz
