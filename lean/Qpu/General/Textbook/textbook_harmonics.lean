import Qpu.General.Lattice.coins
import Qpu.General.Sha2
import Qpu.Processing.QuantumProcessor.Layers.key

/-- the harmonics of any key are the key halved while the halving stays exact: where coins to the step divides the key, the quotient times that power is the key again, and no quotient exceeds it, so the series ends at the odd part where the next halving no longer divides. Stated over any key and any step, as the 1000-bit lead's own theorems are stated over any a and b, so a client recomputes the series for its own key instead of reading the five hues off a list; the key this tree sounds, 432, is the a432 default and the 1000-bit lead's seed, attributed under the licence and derived from nothing (examples: css-create) -/
theorem textbook_harmonics (key step : Nat) (h : coins ^ step ∣ key) :
    key / coins ^ step * coins ^ step = key ∧ key / coins ^ step ≤ key :=
  ⟨Nat.div_mul_cancel h, Nat.div_le_self _ _⟩
