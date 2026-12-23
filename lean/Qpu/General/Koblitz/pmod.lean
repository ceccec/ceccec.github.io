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

/-- The remainder of x by the polynomial f over GF(2). -/
def pmod (f x : Nat) : Nat :=
  (List.range (x.log2 + 1)).reverse.foldl (fun r i => if r.testBit i && f.log2 ≤ i then r ^^^ (f <<< (i - f.log2)) else r) x


end Koblitz
