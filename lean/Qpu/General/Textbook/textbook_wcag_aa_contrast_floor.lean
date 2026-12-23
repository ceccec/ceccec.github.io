import Qpu.General.Octave.c

/-- WCAG 2.2 SC 1.4.3 contrast scaling: every contrast ratio at or above the 4.5:1 normal-text AA threshold (represented in tenths as `45 ≤ c`) meets the 3.0:1 non-text threshold (`30 ≤ c`), by Mathlib's `le_trans`. -/
theorem textbook_wcag_aa_contrast_floor (c : ℕ) (h : 45 ≤ c) : 30 ≤ c :=
  le_trans (by decide : 30 ≤ 45) h
