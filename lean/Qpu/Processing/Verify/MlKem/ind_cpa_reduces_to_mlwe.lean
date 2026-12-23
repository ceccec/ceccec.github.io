import Qpu.Application.Shor.half
import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b
import Qpu.General.Vocabulary.inner
import Qpu.Processing.QuantumGate.S
import Qpu.Processing.QuantumProcessor.ReadoutResonator
import Qpu.Processing.Verify.MlKem.uniform_eq_bit
import Qpu.Processing.Verify.MlKem.uniform_shift
import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.MlKem

/-- The reduction from IND-CPA of K-PKE to Module-LWE: for every adversary `(choose, guess)`, the advantage of the
IND-CPA game `keyReal.bind cpa` over a coin flip is at most the advantage of the distinguisher `cpa` on the key
problem (`keyReal` against `keyRand`) plus the advantage of the distinguisher `encD` on the encryption problem
(`encReal` against `encRand`). The first hop: with a random key the IND-CPA game is `encReal.bind encD`. The second:
with random samples the uniform `c` shifted by the message is uniform, so `encD` outputs a uniform bit. Proved with
Mathlib's `PMF.bind_bind`, `PMF.pure_bind`, `PMF.bind_map`, `PMF.bind_comm`, `PMF.bind_const`,
`PMF.uniformOfFintype_apply`, `sub_add_cancel`, `add_sub_cancel_right`, `Prod.mk.eta`, `ENNReal.toReal_inv`,
`ENNReal.toReal_ofNat`, `one_div` and `abs_sub_le` in the reals ordered by `Real.instIsOrderedAddMonoid`, the numeral
`Nat.instAtLeastTwoHAddOfNat`, and `Qpu.Verify.MlKem.uniform_shift` and `Qpu.Verify.MlKem.uniform_eq_bit` from this
module. -/
theorem ind_cpa_reduces_to_mlwe {M S V U W Msg σ : Type} [AddCommGroup V] [Fintype V] [Nonempty V]
    [AddCommGroup U] [Fintype U] [Nonempty U] [AddCommGroup W] [Fintype W] [Nonempty W]
    (mul : M → S → V) (mat : PMF M) (secret : PMF S) (noise : PMF V)
    (dotT : M → V → S → U × W) (coins : PMF S) (noise₁₂ : PMF (U × W)) (encode : Msg → W)
    (choose : M × V → PMF (Msg × Msg × σ)) (guess : σ → U × W → PMF Bool) :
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
    let encD (y : (M × V) × (U × W)) : PMF Bool :=
      (uniformOfFintype Bool).bind fun b => (choose y.1).bind fun x =>
        (guess x.2.2 (y.2.1, y.2.2 + encode (if b then x.2.1 else x.1))).bind fun b' => PMF.pure (b' == b)
    |((keyReal.bind cpa) true).toReal - 1 / 2| ≤
      |((keyReal.bind cpa) true).toReal - ((keyRand.bind cpa) true).toReal| +
        |((encReal.bind encD) true).toReal - ((encRand.bind encD) true).toReal| := by
  intro keyReal keyRand cpa encReal encRand encD
  have hop : keyRand.bind cpa = encReal.bind encD := by
    simp only [keyRand, cpa, encReal, encD, PMF.bind_bind, PMF.pure_bind]
  have shift : ∀ (m : Msg) (k : U × W → PMF Bool),
      ((uniformOfFintype (U × W)).bind fun c => k (c.1, c.2 + encode m)) = (uniformOfFintype (U × W)).bind k := by
    intro m k
    have := uniform_shift (G := U × W) (fun c => (c.1, c.2 + encode m)) (fun c => (c.1, c.2 - encode m))
      (fun c => by simp) (fun c => by simp)
    conv_rhs => rw [← this]
    rw [bind_map]
    rfl
  have step : ∀ (pk : M × V) (b : Bool),
      ((uniformOfFintype (U × W)).bind fun c => (choose pk).bind fun x =>
        (guess x.2.2 (c.1, c.2 + encode (if b then x.2.1 else x.1))).bind fun b' => PMF.pure (b' == b)) =
      (choose pk).bind fun x => (uniformOfFintype (U × W)).bind fun c =>
        (guess x.2.2 c).bind fun b' => PMF.pure (b' == b) := by
    intro pk b
    rw [bind_comm]
    congr 1
    funext x
    exact shift _ (fun c => (guess x.2.2 c).bind fun b' => PMF.pure (b' == b))
  have inner : ∀ pk : M × V,
      ((uniformOfFintype (U × W)).bind fun c => (uniformOfFintype Bool).bind fun b => (choose pk).bind fun x =>
        (guess x.2.2 (c.1, c.2 + encode (if b then x.2.1 else x.1))).bind fun b' => PMF.pure (b' == b)) =
      uniformOfFintype Bool := by
    intro pk
    rw [bind_comm]
    simp only [step]
    simp_rw [bind_comm (uniformOfFintype Bool)]
    simp_rw [uniform_eq_bit, bind_const]
  have hidden : encRand.bind encD = uniformOfFintype Bool := by
    simp only [encRand, keyRand, encD, PMF.bind_bind, PMF.pure_bind]
    simp only [inner, bind_const]
  have half : ((encRand.bind encD) true).toReal = 1 / 2 := by
    rw [hidden, uniformOfFintype_apply]
    simp
  rw [← half, ← hop]
  exact abs_sub_le _ _ _

end Qpu.Verify.MlKem
