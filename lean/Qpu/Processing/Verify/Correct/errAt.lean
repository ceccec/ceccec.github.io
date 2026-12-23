import Qpu.Physics.HilbertSpace.i

namespace Qpu.Verify.Correct

/-- Single-bit error at position `i` (7-bit vector). -/
def errAt (i : Nat) : List Bool := (List.range 7).map (· == i)


end Qpu.Verify.Correct
