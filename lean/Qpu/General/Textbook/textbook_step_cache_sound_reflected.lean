import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_step_cache_sound

/-- textbook_step_cache_sound reflected by its shape, equality (examples: repository-steps-reused) -/
@[reflection] theorem textbook_step_cache_sound_reflected (f : Nat → Nat) (k₁ k₂ : Nat) (h : k₁ = k₂) : (f k₂) = (f k₁) := Eq.symm (textbook_step_cache_sound f k₁ k₂ h)
