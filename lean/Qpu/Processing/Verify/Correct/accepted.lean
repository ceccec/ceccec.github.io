import Qpu.Processing.Verify.Correct.syndrome

namespace Qpu.Verify.Correct

/-- The checks accept a vector when its syndrome is silent. -/
def accepted (v : List Bool) : Bool := syndrome v == [false, false, false]


end Qpu.Verify.Correct
