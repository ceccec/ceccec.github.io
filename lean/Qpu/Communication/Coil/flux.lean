import Qpu.General.Vocabulary.I
import Qpu.Physics.PhysicalConstant.elementary_charge

namespace Coil
open PhysicalConstant

/-- the flux the coil threads, in units where planck_constant·10¹⁰ is one flux quantum -/
def flux (M I : Nat) : Nat := M * I * 2 * elementary_charge



end Coil
