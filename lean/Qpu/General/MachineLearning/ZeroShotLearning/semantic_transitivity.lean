import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.agree_triangle
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- Honest replacement of the sketch's "semantic transitivity": if `a` agrees with `b`
and `b` with `c` on all but `k` attributes each, then `a` agrees with `c` on all but
`2k`. (The sketch asserted `0.8, 0.8 → 0.6` for undefined real similarities.) -/
theorem semantic_transitivity (a b c : Attr) (k : Nat)
    (hab : a.length = b.length) (hbc : b.length = c.length)
    (h1 : a.length ≤ agree a b + k) (h2 : a.length ≤ agree b c + k) :
    a.length ≤ agree a c + 2 * k := by
  have := agree_triangle a b c hab hbc
  omega

end Qpu.ZeroShot
