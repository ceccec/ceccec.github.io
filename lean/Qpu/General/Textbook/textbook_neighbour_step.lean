import Qpu.General.Lattice.n

/-- one step forward and one step back on a cycle of n positions returns the program (n = 2¹⁶ for g1, 2¹² for g2 and g3), at every edge. From Mathlib's `add_sub_cancel_right` (examples: fold-neighbours) -/
theorem textbook_neighbour_step (n : ℕ) (x : ZMod n) : x + 1 - 1 = x := add_sub_cancel_right x 1
