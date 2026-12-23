import Qpu.Processing.Verify.Uuid.decode_encode_exact
import Qpu.Processing.Verify.Uuid.encode
import Qpu.Processing.Verify.Uuid.messageBits

namespace Qpu.Verify.Uuid

/-- Injectivity of the 122-qubit band encoding: distinct `(program, message)` pairs with 106-bit messages never collide
in the 122-qubit register. Composed from `Qpu.Verify.Uuid.decode_encode_exact` with `Prod.mk.inj`. -/
theorem encode_injective (p₁ m₁ p₂ m₂ : Nat)
    (h₁ : m₁ < 2 ^ messageBits) (h₂ : m₂ < 2 ^ messageBits)
    (heq : encode p₁ m₁ = encode p₂ m₂) : p₁ = p₂ ∧ m₁ = m₂ := by
  have h : (p₁, m₁) = (p₂, m₂) := by
    rw [← decode_encode_exact p₁ m₁ h₁, ← decode_encode_exact p₂ m₂ h₂, heq]
  exact Prod.mk.inj h

end Qpu.Verify.Uuid
