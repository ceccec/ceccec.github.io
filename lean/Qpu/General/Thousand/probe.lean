import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

namespace Thousand

/-- Double the size until the formula reaches `n`: the sizes tried are 0, 1, 3, 7, … -/
def probe (f : Nat → Nat) (n : Nat) : Nat → Nat → Nat
  | 0, hi => hi
  | fuel + 1, hi => if f hi ≥ n then hi else probe f n fuel (coins * hi + seed)


end Thousand
