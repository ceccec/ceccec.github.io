import Qpu.General.Sha3.b
import Qpu.Processing.Verify.MlKem.uniform_shift

namespace Qpu.Verify.MlKem

/-- Comparing any bit with a uniform bit gives a uniform bit. Proved with `Qpu.Verify.MlKem.uniform_shift`. -/
theorem uniform_eq_bit (b' : Bool) :
    ((uniformOfFintype Bool).bind fun b => PMF.pure (b' == b)) = uniformOfFintype Bool := by
  have h : ((uniformOfFintype Bool).bind fun b => PMF.pure (b' == b)) = (uniformOfFintype Bool).map (b' == ·) := rfl
  rw [h]
  cases b'
  · exact uniform_shift _ (fun b => !b) (by decide) (by decide)
  · exact uniform_shift _ id (by decide) (by decide)

end Qpu.Verify.MlKem
