import Qpu.General.Sha3.l

/-- the links of a chain of frames are its consecutive pairs, one fewer than the frames (35 links between 36 frames). From Mathlib's `min_eq_right` and `tsub_le_self`, through the instances `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: verify-scan, verify-scan-one-frame) -/
theorem textbook_scan_links {α : Type} (l : List α) : (l.zip l.tail).length = l.length - 1 := by
  rw [List.length_zip, List.length_tail]; exact min_eq_right tsub_le_self
