
namespace Iso

/-- ISO 16: the tuning note is 440 hertz, and an octave doubles or halves it. -/
theorem tuning_octaves : 440 * 2 = 880 ∧ 440 / 2 = 220 := by decide

end Iso
