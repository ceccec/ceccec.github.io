import Qpu.General.Pbkdf.iterations
import Qpu.General.Pbkdf.saltBytes

namespace Pbkdf

/-- Cut by the double torus: the salt and the iteration floor both close on the octant. -/
theorem pbkdf_on_the_double_torus :
    saltBytes % _root_.vertices = 0 ∧ iterations % _root_.vertices = 0 := by decide +kernel

end Pbkdf
