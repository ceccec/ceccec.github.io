import Qpu.General.Lattice.n

/-- the hue of an address is its handle read in ZMod 360, whose value is the handle mod 360, one value per handle. From Mathlib's `ZMod.val_natCast` (examples: css-one-source, fold-hex-one-source) -/
theorem textbook_css_one_source (n : Nat) : ((n : ZMod 360)).val = n % 360 := ZMod.val_natCast 360 n
