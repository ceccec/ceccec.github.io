import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Verify.MlKem.ind_cpa_reduces_to_mlwe
import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.MlKem

/-- IND-CPA of ML-KEM-768's K-PKE (FIPS 203) reduced to Module-LWE with k = 3, n = 256, q = 3329: with the product of
`ZMod 3329[X]/(X²⁵⁶ + 1)` (`mulRq`, `X²⁵⁶ = -1`), the uniform 3 × 3 matrix, the centred binomial secrets and noise
with η₁ = η₂ = 2 and the message encoded as 1665, every adversary's IND-CPA advantage is at most the advantage of the
distinguisher built from it on Module-LWE with the 3 × 3 matrix `A` plus that of the one built from it on Module-LWE
with the 4 × 3 matrix `(A, t)`. The instance of `Qpu.Verify.MlKem.ind_cpa_reduces_to_mlwe`, with the numeral
`Nat.instAtLeastTwoHAddOfNat`. -/
theorem ml_kem_768_ind_cpa_reduces_to_mlwe {σ : Type}
    (choose : (Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329) →
      PMF ((Fin 256 → Bool) × (Fin 256 → Bool) × σ))
    (guess : σ → (Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329) → PMF Bool) :
    let mulRq (a b : Fin 256 → ZMod 3329) : Fin 256 → ZMod 3329 := fun k =>
      ∑ i : Fin 256, ∑ j : Fin 256,
        if i.val + j.val = k.val then a i * b j else if i.val + j.val = k.val + 256 then -(a i * b j) else 0
    let cbd (x : Fin 2 → Bool × Bool) : ZMod 3329 := ∑ j, (((x j).1.toNat : ZMod 3329) - (x j).2.toNat)
    let eta : PMF (Fin 3 → Fin 256 → ZMod 3329) :=
      (uniformOfFintype (Fin 3 → Fin 256 → Fin 2 → Bool × Bool)).map fun x i c => cbd (x i c)
    let mul (A : Fin 3 → Fin 3 → Fin 256 → ZMod 3329) (s : Fin 3 → Fin 256 → ZMod 3329) : Fin 3 → Fin 256 → ZMod 3329 :=
      fun i => ∑ j, mulRq (A i j) (s j)
    let mat : PMF (Fin 3 → Fin 3 → Fin 256 → ZMod 3329) := uniformOfFintype _
    let secret := eta
    let noise := eta
    let dotT (A : Fin 3 → Fin 3 → Fin 256 → ZMod 3329) (t r : Fin 3 → Fin 256 → ZMod 3329) :
        (Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329) :=
      (fun j => ∑ i, mulRq (A i j) (r i), ∑ i, mulRq (t i) (r i))
    let coins := eta
    let noise₁₂ : PMF ((Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329)) :=
      (uniformOfFintype ((Fin 3 → Fin 256 → Fin 2 → Bool × Bool) × (Fin 256 → Fin 2 → Bool × Bool))).map
        fun x => (fun i c => cbd (x.1 i c), fun c => cbd (x.2 c))
    let encode (m : Fin 256 → Bool) : Fin 256 → ZMod 3329 := fun c => if m c then 1665 else 0
    let keyReal : PMF ((Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) :=
      mat.bind fun A => secret.bind fun s => noise.bind fun e => PMF.pure (A, mul A s + e)
    let keyRand : PMF ((Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) := mat.bind fun A => (uniformOfFintype (Fin 3 → Fin 256 → ZMod 3329)).bind fun t => PMF.pure (A, t)
    let cpa (pk : (Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) : PMF Bool :=
      coins.bind fun r => noise₁₂.bind fun e => (uniformOfFintype Bool).bind fun b => (choose pk).bind fun x =>
        (guess x.2.2 ((dotT pk.1 pk.2 r + e).1, (dotT pk.1 pk.2 r + e).2 + encode (if b then x.2.1 else x.1))).bind
          fun b' => PMF.pure (b' == b)
    let encReal : PMF (((Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) × ((Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329))) :=
      keyRand.bind fun pk => coins.bind fun r => noise₁₂.bind fun e => PMF.pure (pk, dotT pk.1 pk.2 r + e)
    let encRand : PMF (((Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) × ((Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329))) := keyRand.bind fun pk => (uniformOfFintype ((Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329))).bind fun c => PMF.pure (pk, c)
    let encD (y : ((Fin 3 → Fin 3 → Fin 256 → ZMod 3329) × (Fin 3 → Fin 256 → ZMod 3329)) × ((Fin 3 → Fin 256 → ZMod 3329) × (Fin 256 → ZMod 3329))) : PMF Bool :=
      (uniformOfFintype Bool).bind fun b => (choose y.1).bind fun x =>
        (guess x.2.2 (y.2.1, y.2.2 + encode (if b then x.2.1 else x.1))).bind fun b' => PMF.pure (b' == b)
    |((keyReal.bind cpa) true).toReal - 1 / 2| ≤
      |((keyReal.bind cpa) true).toReal - ((keyRand.bind cpa) true).toReal| +
        |((encReal.bind encD) true).toReal - ((encRand.bind encD) true).toReal| := by
  intro mulRq cbd eta mul mat secret noise dotT coins noise₁₂ encode
  exact ind_cpa_reduces_to_mlwe mul mat secret noise dotT coins noise₁₂ encode choose guess

end Qpu.Verify.MlKem
