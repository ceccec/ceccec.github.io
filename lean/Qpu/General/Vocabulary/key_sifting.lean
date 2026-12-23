import Qpu.General.Vocabulary.measure
import Qpu.General.Vocabulary.prepare
import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- 3.6.2 quantum cryptography: the receiver reads the sender's bit exactly when the two chose the same basis. -/
theorem key_sifting (bit basis : Bool) :
    measure basis (prepare bit basis) = some bit ∧ measure (!basis) (prepare bit basis) = none := by
  cases bit <;> cases basis <;> decide

end Vocabulary
