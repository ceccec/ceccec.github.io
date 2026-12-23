import Qpu.General.Lms.leaves

namespace Lms

/-- Each admitted height holds the one-time keys its power of two states. -/
theorem lms_sp_800_208 :
    leaves 5 = 32 ∧ leaves 10 = 1024 ∧ leaves 15 = 32768 ∧ leaves 20 = 1048576
      ∧ leaves 25 = 33554432 := by decide

end Lms
