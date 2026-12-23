import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_no_cloning

/-- textbook_no_cloning reflected by its shape (examples: algorithm-no-cloning) -/
@[reflection] theorem textbook_no_cloning_reflected {K V : Type} [CommRing K] [AddCommGroup V] [Module K V] (f : V →ₗ[K] TensorProduct K V V) (a b : V) (ha : f a = a ⊗ₜ a) (hb : f b = b ⊗ₜ b) (hab : f (a + b) = (a + b) ⊗ₜ (a + b)) : (0) = (a ⊗ₜ[K] b + b ⊗ₜ[K] a) := Eq.symm (textbook_no_cloning f a b ha hb hab)
