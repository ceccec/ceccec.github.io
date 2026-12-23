import Qpu.General.Koblitz.k409_step_0
import Qpu.General.Koblitz.k409_step_1
import Qpu.General.Koblitz.k409_step_2
import Qpu.General.Koblitz.k409_step_3
import Qpu.General.Koblitz.k409_step_4
import Qpu.General.Koblitz.k409_step_5
import Qpu.General.Koblitz.k409_step_6
import Qpu.General.Koblitz.k409_step_7
import Qpu.General.Koblitz.k409_step_8
import Qpu.General.Koblitz.poly
import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz.sqRun_chain

namespace Koblitz

theorem k409_sq : sqRun (poly [409, 87, 0]) 2 409 = 2 := by
  have c1 := sqRun_chain k409_step_0 k409_step_1
  have c2 := sqRun_chain c1 k409_step_2
  have c3 := sqRun_chain c2 k409_step_3
  have c4 := sqRun_chain c3 k409_step_4
  have c5 := sqRun_chain c4 k409_step_5
  have c6 := sqRun_chain c5 k409_step_6
  have c7 := sqRun_chain c6 k409_step_7
  have c8 := sqRun_chain c7 k409_step_8
  exact c8

end Koblitz
