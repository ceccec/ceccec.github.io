
namespace Iso

/-- ISO/IEC Guide 98-3:2008, 4.3.7: a reading shown to a resolution δ lies anywhere in ±δ/2 alike, a rectangular distribution whose
variance (δ/2)²/3 is δ²/2²/3 by `div_pow`, that is δ²/12, so its standard uncertainty is δ/(2√3). -/
theorem gum_rectangular (δ : ℚ) : (δ / 2) ^ 2 / 3 = δ ^ 2 / 2 ^ 2 / 3 := by rw [div_pow]

end Iso
