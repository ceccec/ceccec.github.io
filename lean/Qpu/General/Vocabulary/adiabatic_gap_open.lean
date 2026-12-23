import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Vocabulary.gapSquared

namespace Vocabulary

/-- 3.4.15 adiabatic quantum computing: the gap along the path from the first Hamiltonian to the last never closes. -/
theorem adiabatic_gap_open (n k : Nat) (hn : 0 < n) (hk : k ≤ n) : 0 < gapSquared n k := by
  unfold gapSquared
  rcases Nat.eq_zero_or_pos k with h | h
  · subst h; exact Nat.add_pos_left (Nat.mul_pos (by omega) (by omega)) _
  · have : n - k ≤ n := Nat.sub_le n k
    exact Nat.add_pos_right _ (Nat.mul_pos h h)

end Vocabulary
