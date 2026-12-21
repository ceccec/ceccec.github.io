/-
  BIRCH AND SWINNERTON-DYER — s ↦ 2 − s IS AN INVOLUTION, AND THE ROOT NUMBER IS ITS SIGN.

  The completed L-function of an elliptic curve E/ℚ satisfies Λ(E,s) = w·Λ(E,2−s) with w = ±1 (a theorem for E/ℚ through
  modularity; Silverman, The Arithmetic of Elliptic Curves, App. C §16), so σ(s) = 2 − s is an involution whose unique
  fixed point is the central point s = 1 — where the Clay problem (Wiles, the official description) takes the order of
  vanishing of L(E,s) and asks that it equal the rank of E(ℚ).

  Two consequences of the functional equation are decided below on the hex cluster −8…7: only Λ's values at s and at
  σ(s) enter, and for every root number w and every such pair of values in the cluster, w² = 1 wherever Λ does not
  vanish, and w = −1 forces Λ(1) = 0. And the parity statement is made exact on every rank 0…15: for a sign w,
  w = (−1)^r says precisely that w = 1 exactly when r is even. With r the ANALYTIC rank, ord_{s=1} L(E,s), that equality
  follows from the functional equation; with r the ALGEBRAIC rank of E(ℚ) it is the parity conjecture — open in general,
  known for the p^∞-Selmer rank (Dokchitser–Dokchitser, Annals 172, 2010) and implied by the finiteness of Sha. Nothing
  here involves an elliptic curve, L(E,s) or a rank; Λ enters only through its two values at s and σ(s).
-/

-- The hex clusters are lists the kernel walks member by member; the walk is deeper than the default limit.
set_option maxRecDepth 100000

/-- THE HEX CLUSTER: the sixteen values of one signed hex digit, −8…7. Every law below is decided by the kernel on
    every member of it (`decide`), never assumed: a gap would be a member where it fails, and the kernel checks each. -/
def hexInts : List Int := (List.range 16).map (fun (i : Nat) => (i : Int) - 8)

namespace Formal.BSD

/-- σ(s) = 2 − s, the functional equation's reflection. -/
def σ (s : Int) : Int := 2 - s

/-- σ² = id — at every s of the hex cluster. -/
theorem sigma_is_an_involution : hexInts.all (fun s => σ (σ s) == s) = true := by decide

/-- The central point s = 1 is the unique fixed point in the hex cluster — the point BSD is about. -/
theorem central_point_is_the_fixed_point : hexInts.all (fun s => (σ s == s) == (s == 1)) = true := by decide

/-- WHY w² = 1: if Λ(σ s) = w·Λ(s) at every s, only two values enter — a = Λ(s) and b = Λ(σ s) — with b = w·a and,
    reflecting back, a = w·b; where a ≠ 0 that forces w·w = 1. Decided at every w, a and b of the hex cluster
    (4096 cases). -/
theorem root_number_squares_to_one :
    hexInts.all (fun w => hexInts.all (fun a => hexInts.all (fun b =>
      !(b == w * a && a == w * b && a != 0) || w * w == 1))) = true := by decide

/-- A ROOT NUMBER OF −1 FORCES A ZERO AT THE CENTRE: σ fixes s = 1, so Λ(1) = w·Λ(1); with w = −1 the value a = Λ(1)
    satisfies a = −a, and the only such a in the hex cluster is 0 — the analytic rank is then at least one. -/
theorem root_number_minus_one_forces_a_central_zero :
    σ 1 = 1 ∧ hexInts.all (fun a => !(a == -1 * a) || a == 0) = true := by decide

/-- (−1)^r for a rank r. -/
def sign (r : Nat) : Int := if r % 2 = 0 then 1 else -1

/-- THE PARITY EQUIVALENCE, EXACT: for a sign w (w = 1 or w = −1), w = (−1)^r holds exactly when (w = 1 ↔ r is even),
    at every rank r of the hex cluster 0…15. -/
theorem root_number_one_iff_rank_even :
    [1, -1].all (fun (w : Int) => (List.range 16).all (fun r => (w == sign r) == ((w == 1) == (r % 2 == 0)))) = true := by
  decide

/-- Parity as an action: one more in the rank negates the sign and two more returns it, at every r of 0…15 — the sign
    intertwines r ↦ r + 1 with the involution w ↦ −w on {1, −1}. -/
theorem parity_is_an_involution :
    (List.range 16).all (fun r => sign (r + 1) == -(sign r) && sign (r + 2) == sign r) = true := by decide

end Formal.BSD
