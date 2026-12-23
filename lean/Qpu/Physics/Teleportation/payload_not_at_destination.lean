import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Physics.Teleportation.no_signalling_without_bits
import Qpu.Processing.QuantumGate.conj

namespace Teleportation

/-- The payload is not at the destination before the bits arrive: no function of Bob's state before the two classical bits returns
the sent qubit, since by `Teleportation.no_signalling_without_bits` that state is I/2 for |0⟩ and for |1⟩ alike, and a function
cannot return both. The proof uses, from Mathlib and Lean: `Teleportation.no_signalling_without_bits`, `map_zero`, `map_one`,
`RingHom.instRingHomClass`, `RingHomClass.toMonoidWithZeroHomClass`, `MonoidWithZeroHomClass.toMonoidHomClass`,
`MonoidWithZeroHomClass.toZeroHomClass`, `MonoidHomClass.toOneHomClass`, `one_ne_zero._simp_1`, `NeZero.charZero_one`,
`Complex.instCharZero`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `zero_add`, `add_zero`, `mul_one`,
`MulZeroClass.mul_zero`, `eq_self`, `of_eq_true`, `congr`, `congrArg`, `congrFun`, `congrFun'`, `Eq.symm` and `Eq.trans`. -/
theorem payload_not_at_destination :
    ¬ ∃ f : Matrix (Fin 2) (Fin 2) ℂ → Fin 2 → ℂ, ∀ a b : ℂ, a * conj a + b * conj b = 1 →
      f ((1 / 4 : ℂ) • ∑ k : Fin 4, vecMulVec ((bob a b) k) (star ((bob a b) k))) = ![a, b] := by
  rintro ⟨f, hf⟩
  have h1 := hf 1 0 (by simp)
  have h2 := hf 0 1 (by simp)
  rw [no_signalling_without_bits 1 0 (by simp)] at h1
  rw [no_signalling_without_bits 0 1 (by simp)] at h2
  have h := congrFun (h1.symm.trans h2) 0
  simp at h

end Teleportation
