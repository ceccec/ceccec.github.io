
namespace Qpu.CausalInference

/-- Theorem 32. The triangle is an ordered causal graph and `X` is not exogenous (it has `Z`
as parent), while `Z` is. -/
theorem triangle_shape : triangle.ordered = true ∧ triangle.parents 1 = [0] ∧ triangle.exogenous 0 :=
  ⟨rfl, rfl, rfl, fun _ => rfl⟩

end Qpu.CausalInference
