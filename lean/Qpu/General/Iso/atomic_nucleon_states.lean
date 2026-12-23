import Qpu.General.Lattice.n

namespace Iso

/-- ISO 80000-10: an atomic nucleus of `z` protons and `n` neutrons spans `2 ^ (z + n)` spin-up/down microstates
(`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_sum`, `Fintype.card_fin`). -/
theorem atomic_nucleon_states (z n : Nat) :
    Fintype.card (Fin z ⊕ Fin n → Bool) = 2 ^ (z + n) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_sum, Fintype.card_fin]

end Iso
