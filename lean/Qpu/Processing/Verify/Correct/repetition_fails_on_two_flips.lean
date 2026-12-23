import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Correct.maj3

namespace Qpu.Verify.Correct

/-- Failure control: two flips defeat the repetition code — the majority
    votes for the wrong bit. -/
theorem repetition_fails_on_two_flips (b : Bool) : maj3 (!b) (!b) b = !b := by
  cases b <;> decide

end Qpu.Verify.Correct
