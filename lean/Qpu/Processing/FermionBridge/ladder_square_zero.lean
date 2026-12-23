import Qpu.General.Vocabulary.I
import Qpu.Processing.FermionBridge.square_expand
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Y

namespace FermionBridge

/-- A ladder squares to nothing: `a a = 0` whenever `X` and `Y` square to the identity and anticommute. The halves leave the
product (`smul_mul_smul_comm`, with `IsScalarTower.right`, `IsScalarTower.left`, `Algebra.to_smulCommClass` and
`Nat.instAtLeastTwoHAddOfNat`), `X` and `iY` anticommute (`mul_smul_comm`, `smul_mul_assoc`, `smul_neg`), so the square is
`X² + (iY)²` (`FermionBridge.square_expand`), and `1 + i²·1 = 0` (`Complex.I_mul_I`, `neg_one_smul`, `add_neg_cancel`,
`smul_zero`). -/
theorem ladder_square_zero (X Y : A) (hX : X * X = 1) (hY : Y * Y = 1) (hXY : X * Y = -(Y * X)) :
    ((1 / 2 : ℂ) • (X + I • Y)) * ((1 / 2 : ℂ) • (X + I • Y)) = 0 := by
  rw [smul_mul_smul_comm, square_expand X (I • Y) (by rw [mul_smul_comm, smul_mul_assoc, hXY, smul_neg]), smul_mul_smul_comm,
    hX, hY, I_mul_I, neg_one_smul, add_neg_cancel, smul_zero]

end FermionBridge
