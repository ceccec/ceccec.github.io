
namespace Vocabulary

/-- 3.2.13 eigenstate: the two superpositions are the eigenstates of X, kept up to a sign. -/
theorem eigenstates_of_x : X.apply (1, 1) = (1, 1) ∧ X.apply (1, -1) = (-1, 1) := by decide

end Vocabulary
