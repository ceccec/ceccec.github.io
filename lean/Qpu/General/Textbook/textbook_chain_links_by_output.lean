import Qpu.General.Lattice.n

/-- each pulse of a chain but the first names the output of the pulse before it, so a chain of n + 1 pulses has n links: the pulses without the first. From Mathlib's `Finset.card_erase_of_mem`, `Finset.mem_range` and `Finset.card_range` (examples: attest-read-chain) -/
theorem textbook_chain_links_by_output (n : ℕ) : ((Finset.range (n + 1)).erase 0).card = n := by
  rw [Finset.card_erase_of_mem (Finset.mem_range.mpr (Nat.succ_pos n)), Finset.card_range]
  rfl
