import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

namespace Thousand

/-- The least size in `[lo, hi]` at which the formula reaches `n`, by halving the interval. -/
def bisect (f : Nat → Nat) (n : Nat) : Nat → Nat → Nat → Nat
  | 0, lo, _ => lo
  | fuel + 1, lo, hi =>
    if lo ≥ hi then lo
    else if f ((lo + hi) / coins) ≥ n then bisect f n fuel lo ((lo + hi) / coins) else bisect f n fuel ((lo + hi) / coins + seed) hi


end Thousand
