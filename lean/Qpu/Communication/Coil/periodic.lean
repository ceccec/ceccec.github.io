import Qpu.Communication.Coil.flux
import Qpu.General.MlDsa.k
import Qpu.General.Vocabulary.I
import Qpu.Physics.PhysicalConstant.planck_constant

namespace Coil

/-- the qubit reads the flux modulo one flux quantum: a whole flux quantum added leaves it unchanged, for every M and every current -/
theorem periodic (M I k : Nat) : (flux M I + k * (planck_constant * 10 ^ 10)) % (planck_constant * 10 ^ 10) = flux M I % (planck_constant * 10 ^ 10) :=
  Nat.add_mul_mod_self_right _ _ _

end Coil
/-- info: 'Coil.periodic' depends on axioms: [propext] -/
#guard_msgs in #print axioms Coil.periodic
