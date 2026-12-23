
namespace Vocabulary

/-- 3.5.8 boson sampling: the permanent of the beam splitter is zero where its determinant is not, so two bosons never leave by different ports. -/
theorem bosons_bunch : Hd.perm = 0 ∧ Hd.det = -2 := by decide

end Vocabulary
