import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.Processing.Verify.Hexbit.hexCode
import Qpu.Processing.Verify.Hexbit.unhexCode

namespace Qpu.Verify.Hexbit

/-- Every nibble survives the round trip: encode then decode is the identity
    on 0..15, enumerated case by case so the kernel decides each limb. -/
theorem hex_roundtrips (n : Nat) (h : n < 16) : unhexCode (hexCode n) = n := by
  match n, h with
  | 0, _ => decide
  | 1, _ => decide
  | 2, _ => decide
  | 3, _ => decide
  | 4, _ => decide
  | 5, _ => decide
  | 6, _ => decide
  | 7, _ => decide
  | 8, _ => decide
  | 9, _ => decide
  | 10, _ => decide
  | 11, _ => decide
  | 12, _ => decide
  | 13, _ => decide
  | 14, _ => decide
  | 15, _ => decide
  | _+16, h => omega

end Qpu.Verify.Hexbit
