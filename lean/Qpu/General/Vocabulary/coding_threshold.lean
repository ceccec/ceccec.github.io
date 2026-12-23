
namespace Vocabulary

/-- 3.4.18 quantum coding, threshold: with a logical error of three times the square of the physical error, coding helps below one third and harms above it. -/
theorem coding_threshold : 3 * 100 * 100 < 100 * 1000 ∧ 400 * 1000 < 3 * 400 * 400 := by decide

end Vocabulary
