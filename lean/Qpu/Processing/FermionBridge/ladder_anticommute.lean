import Qpu.General.Vocabulary.I
import Qpu.Processing.FermionBridge.anticommutator_expand
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Y

namespace FermionBridge

/-- The ladders of a mode anticommute to the identity: `a a† + a† a = 1` whenever `X` and `Y` square to the identity. The halves
leave the products (`smul_mul_assoc`, `mul_smul_comm`, `smul_add`, with `IsScalarTower.right` and `Algebra.to_smulCommClass`),
the anticommutator expands (`FermionBridge.anticommutator_expand`), `(iY)² = i²Y² = -1` (`smul_mul_smul_comm`, `IsScalarTower.left`,
`Complex.I_mul_I`, `neg_one_smul`), the four units add (`neg_add`, `sub_neg_eq_add`, `two_smul`, with
`Nat.instAtLeastTwoHAddOfNat`), and the two halves cancel the two twos (`one_div`, `inv_smul_smul₀`, `two_ne_zero`, through
`CharZero.NeZero.two` and `Complex.instCharZero`). -/
theorem ladder_anticommute (X Y : A) (hX : X * X = 1) (hY : Y * Y = 1) :
    ((1 / 2 : ℂ) • (X + I • Y)) * ((1 / 2 : ℂ) • (X - I • Y)) + ((1 / 2 : ℂ) • (X - I • Y)) * ((1 / 2 : ℂ) • (X + I • Y)) = 1 := by
  rw [smul_mul_assoc, mul_smul_comm, smul_mul_assoc, mul_smul_comm, ← smul_add, ← smul_add, anticommutator_expand,
    smul_mul_smul_comm, hX, hY, I_mul_I, neg_one_smul, ← neg_add, sub_neg_eq_add, ← two_smul ℂ (1 : A), one_div,
    ← two_smul ℂ ((2 : ℂ) • (1 : A)), inv_smul_smul₀ two_ne_zero, inv_smul_smul₀ two_ne_zero]

end FermionBridge
