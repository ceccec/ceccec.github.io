import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Verify.Correct

/-- Every 7-bit vector, as the binary numerals below 128. -/
def vectors : List (List Bool) :=
  (List.range 128).map fun n => (List.range 7).map fun i => n / 2 ^ i % 2 == 1


end Qpu.Verify.Correct
