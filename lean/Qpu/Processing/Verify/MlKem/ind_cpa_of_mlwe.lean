import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.S
import Qpu.Processing.Verify.MlKem.ind_cpa_reduces_to_mlwe
import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.MlKem

/-- IND-CPA of K-PKE from Module-LWE hardness as an explicit hypothesis: when no distinguisher has advantage above
`δ₁` on the key problem nor above `δ₂` on the encryption problem, no adversary has IND-CPA advantage above `δ₁ + δ₂`.
Composed from `Qpu.Verify.MlKem.ind_cpa_reduces_to_mlwe` with Mathlib's `le_trans` and `add_le_add`, the order of the
reals `Real.instIsOrderedAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono` and `covariant_swap_add_of_covariant_add`,
and the numeral `Nat.instAtLeastTwoHAddOfNat`. -/
theorem ind_cpa_of_mlwe {M S V U W Msg σ : Type} [AddCommGroup V] [Fintype V] [Nonempty V]
    [AddCommGroup U] [Fintype U] [Nonempty U] [AddCommGroup W] [Fintype W] [Nonempty W]
    (mul : M → S → V) (mat : PMF M) (secret : PMF S) (noise : PMF V)
    (dotT : M → V → S → U × W) (coins : PMF S) (noise₁₂ : PMF (U × W)) (encode : Msg → W)
    (choose : M × V → PMF (Msg × Msg × σ)) (guess : σ → U × W → PMF Bool) (δ₁ δ₂ : ℝ) :
    let keyReal : PMF (M × V) :=
      mat.bind fun A => secret.bind fun s => noise.bind fun e => PMF.pure (A, mul A s + e)
    let keyRand : PMF (M × V) := mat.bind fun A => (uniformOfFintype V).bind fun t => PMF.pure (A, t)
    let cpa (pk : M × V) : PMF Bool :=
      coins.bind fun r => noise₁₂.bind fun e => (uniformOfFintype Bool).bind fun b => (choose pk).bind fun x =>
        (guess x.2.2 ((dotT pk.1 pk.2 r + e).1, (dotT pk.1 pk.2 r + e).2 + encode (if b then x.2.1 else x.1))).bind
          fun b' => PMF.pure (b' == b)
    let encReal : PMF ((M × V) × (U × W)) :=
      keyRand.bind fun pk => coins.bind fun r => noise₁₂.bind fun e => PMF.pure (pk, dotT pk.1 pk.2 r + e)
    let encRand : PMF ((M × V) × (U × W)) := keyRand.bind fun pk => (uniformOfFintype (U × W)).bind fun c => PMF.pure (pk, c)
    (∀ D : M × V → PMF Bool, |((keyReal.bind D) true).toReal - ((keyRand.bind D) true).toReal| ≤ δ₁) →
    (∀ D : (M × V) × (U × W) → PMF Bool, |((encReal.bind D) true).toReal - ((encRand.bind D) true).toReal| ≤ δ₂) →
    |((keyReal.bind cpa) true).toReal - 1 / 2| ≤ δ₁ + δ₂ := by
  intro keyReal keyRand cpa encReal encRand h₁ h₂
  exact le_trans (ind_cpa_reduces_to_mlwe mul mat secret noise dotT coins noise₁₂ encode choose guess)
    (add_le_add (h₁ cpa) (h₂ _))

end Qpu.Verify.MlKem
