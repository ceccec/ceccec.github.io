import Qpu.Information.Qubit.digits_thirtytwo
import Qpu.Information.Qubit.versionAt
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- the thirty-one digits other than the version digit, in order -/
theorem digits_held : (List.range digits).filter (· ≠ versionAt) =
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31] := by
  rw [digits_thirtytwo]; rfl

end Qubit
