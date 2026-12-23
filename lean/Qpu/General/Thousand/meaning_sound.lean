import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Thousand.formulas
import Qpu.General.Thousand.least
import Qpu.General.Thousand.meaning

namespace Thousand

/-- Whatever `meaning n` answers is true: that family's formula, at that size, is `n`. -/
theorem meaning_sound {n : Nat} {family name : String} {k : Nat} (h : (family, name, k) ∈ meaning n) :
    ∃ F, F ∈ formulas ∧ F.family = family ∧ F.name = name ∧ F.f k = n := by
  unfold meaning at h
  rcases List.mem_filterMap.mp h with ⟨F, hF, hk⟩
  refine ⟨F, hF, ?_⟩
  by_cases e : F.f (least F.f n) = n
  · rw [if_pos e] at hk
    injection hk with hk
    injection hk with h1 h2
    injection h2 with h2 h3
    subst h1 h2 h3
    exact ⟨rfl, rfl, e⟩
  · rw [if_neg e] at hk
    cases hk

end Thousand
