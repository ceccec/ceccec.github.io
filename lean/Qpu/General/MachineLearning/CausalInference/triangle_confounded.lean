
namespace Qpu.CausalInference

/-- Theorem 33 (association is not causation). In the triangle the observed difference in `Y`
between the two worlds where `X = 1` and `X = 0` is 2, but the causal effect `do(X := 1)` versus
`do(X := 0)` on `Y` is 1, for every coin. -/
theorem triangle_confounded (u : Nat → Nat) :
    triangle.value (fun _ => 1) 2 = 2 ∧ triangle.value (fun _ => 0) 2 = 0 ∧
    (triangle.doOp 1 1).value u 2 = (triangle.doOp 1 0).value u 2 + 1 :=
  ⟨rfl, rfl, rfl⟩

end Qpu.CausalInference
