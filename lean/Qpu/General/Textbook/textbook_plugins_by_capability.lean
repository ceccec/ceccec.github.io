import Qpu.General.Lattice.n

/-- a capability plugin that writes into another plugin's options runs strictly before it, so at least one order step before: m < n gives m + 1 ≤ n. From Mathlib's `Order.add_one_le_of_lt` (examples: textbook-plugins-by-capability) -/
theorem textbook_plugins_by_capability (m n : ℕ) (h : m < n) : m + 1 ≤ n := Order.add_one_le_of_lt h
