import Qpu.General.Sha3.b

/-- no-cloning from linearity: a linear map that copies a and b (a ↦ a ⊗ a, b ↦ b ⊗ b) copies a + b only when the cross terms a ⊗ b + b ⊗ a vanish, since (a + b) ⊗ (a + b) carries them and the linear image does not. From Mathlib's `map_add`, `TensorProduct.add_tmul`, `TensorProduct.tmul_add`, `add_assoc`, `add_comm`, `add_eq_left`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `SemilinearMapClass.toAddHomClass`, `LinearMap.semilinearMapClass` (examples: algorithm-no-cloning) -/
theorem textbook_no_cloning {K V : Type} [CommRing K] [AddCommGroup V] [Module K V] (f : V →ₗ[K] TensorProduct K V V) (a b : V)
  (ha : f a = a ⊗ₜ a) (hb : f b = b ⊗ₜ b) (hab : f (a + b) = (a + b) ⊗ₜ (a + b)) : a ⊗ₜ[K] b + b ⊗ₜ[K] a = 0 := by
  rw [map_add, ha, hb, TensorProduct.add_tmul, TensorProduct.tmul_add, TensorProduct.tmul_add,
    add_assoc (a ⊗ₜ[K] a) (a ⊗ₜ[K] b), ← add_assoc (a ⊗ₜ[K] b) (b ⊗ₜ[K] a) (b ⊗ₜ[K] b),
    add_comm (a ⊗ₜ[K] b + b ⊗ₜ[K] a) (b ⊗ₜ[K] b), ← add_assoc (a ⊗ₜ[K] a) (b ⊗ₜ[K] b)] at hab
  exact add_eq_left.mp hab.symm
