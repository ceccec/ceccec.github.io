import Qpu.General.Lattice.n
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

namespace Koblitz
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in
set_option maxRecDepth 100000 in

/-- b ^ e modulo n by squaring. -/
def powMod (b e n : Nat) : Nat :=
  (List.range (e.log2 + 1)).reverse.foldl (fun r i => let r2 := r * r % n; if e.testBit i then r2 * b % n else r2) 1


end Koblitz
