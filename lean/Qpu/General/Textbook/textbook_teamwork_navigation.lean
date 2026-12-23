import Qpu.General.Lattice.n

/-- on n axes, two steps each, an actor has n · 2 neighbours, and with itself n · 2 + 1 (three axes: 6 and 7). From Mathlib's `Fintype.card_option`, `Fintype.card_prod`, `Fintype.card_fin` and `Fintype.card_bool` (examples: fold-navigate) -/
theorem textbook_teamwork_navigation (n : Nat) : Fintype.card (Option (Fin n × Bool)) = n * 2 + 1 := by
  rw [Fintype.card_option, Fintype.card_prod, Fintype.card_fin, Fintype.card_bool]
