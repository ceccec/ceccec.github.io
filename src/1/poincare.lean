/-
  POINCARÉ — THE EULER CHARACTERISTIC AND THE GENUS, AN INVERSE PAIR (NOT AN INVOLUTION). The conjecture itself is
  Grigori Perelman's theorem (2002-03, Ricci flow with surgery, completing Hamilton's programme), and the credit is his.

  What this file proves is surface arithmetic the corpus uses: χ(Σ_g) = 2 − 2g on closed orientable surfaces
  (Hatcher, Algebraic Topology, §2.2 after Thm 2.44), with g recovered from χ. The pair is NOT an involution of
  either set (cross.lean and one.lean prove chi ∘ chi moves 0). rank H₁(Σ_g) = 2g (Hatcher Ex. 2.36) is not formalised
  here: what is proved is the arithmetic 2 − χ = 2g that it equals once b₀ = b₂ = 1.

  The Clay problem is three-dimensional — is every simply connected closed 3-manifold the 3-sphere? — and χ cannot speak
  to it: every closed odd-dimensional manifold has χ = 0 (Hatcher Cor. 3.37). These are facts about surfaces.
-/

-- The hex clusters are lists the kernel walks member by member; the walk is deeper than the default limit.
set_option maxRecDepth 100000

/-- THE HEX CLUSTER: the sixteen values of one signed hex digit, −8…7. Every law below is decided by the kernel on
    every member of it (`decide`), never assumed: a gap would be a member where it fails, and the kernel checks each. -/
def hexInts : List Int := (List.range 16).map (fun (i : Nat) => (i : Int) - 8)

namespace Formal.Poincare

/-- χ(Σ_g) = 2 − 2g for a closed orientable surface of genus g. -/
def chi (g : Int) : Int := 2 - 2 * g

/-- g recovered from χ. -/
def genus (c : Int) : Int := (2 - c) / 2

/-- genus ∘ chi is the identity: χ loses nothing about g — at every g of the hex cluster. -/
theorem chi_and_genus_are_inverse : hexInts.all (fun g => genus (chi g) == g) = true := by decide

/-- chi ∘ genus is the identity on the even values — exactly the values χ takes — at every c of the hex cluster. -/
theorem chi_after_genus_is_identity_on_the_even : hexInts.all (fun c => c % 2 != 0 || chi (genus c) == c) = true := by decide

/-- The sphere S²: g = 0, χ = 2. (Poincaré's conjecture concerns the 3-sphere S³, whose χ is 0.) -/
theorem sphere_has_euler_characteristic_two : chi 0 = 2 := by decide

/-- The torus: g = 1, χ = 0 — by Gauss–Bonnet it is the surface that admits a flat metric. -/
theorem torus_has_euler_characteristic_zero : chi 1 = 0 := by decide

/-- THIS CORPUS: genus 2, χ = −2, and 2 − χ = 4 — the band count the census uses (rank H₁ of the double torus). -/
theorem double_torus_has_chi_minus_two_and_rank_four : chi 2 = -2 ∧ 2 - chi 2 = 4 := by decide

/-- 2 − χ = 2g: the arithmetic rank H₁(Σ_g) = 2g equals (Hatcher Ex. 2.36) — at every g of the hex cluster. -/
theorem homology_rank_is_twice_the_genus : hexInts.all (fun g => 2 - chi g == 2 * g) = true := by decide

/-! ### Curved cases, through hexagons

  A closed surface tiled by polygons meeting three at each vertex: hexagons are flat, a pentagon carries positive
  curvature and a heptagon negative. With p pentagons, x hexagons and h heptagons, every edge has two ends and every
  vertex three, so 2E = 3V = S where S = 5p + 6x + 7h, and F = p + x + h. Then 6(V − E + F) = 2S − 3S + 6F = p − h:
  the curvature of the surface is exactly the pentagon excess, 6χ = p − h (discrete Gauss–Bonnet; Goldberg 1937 for
  the sphere). Surface arithmetic, like the rest of this file: it says nothing about 3-manifolds. -/

/-- The degree sum S = 5p + 6x + 7h, which is 2E and 3V. -/
def degreeSum (p x h : Int) : Int := 5 * p + 6 * x + 7 * h
/-- V − E + F of the tiling, for counts whose degree sum is a multiple of 6 (so V and E are whole). -/
def tilingChi (p x h : Int) : Int := degreeSum p x h / 3 - degreeSum p x h / 2 + (p + x + h)

/-- THE CURVATURE IS THE PENTAGON EXCESS: 6χ = p − h for every realizable count — decided at every (p, x, h) with
    each count in the sixteen values 0…15 (4096 tilings), so no cluster member is skipped. -/
theorem curvature_is_the_pentagon_excess :
    (List.range 16).all (fun p => (List.range 16).all (fun x => (List.range 16).all (fun h =>
      degreeSum p x h % 6 != 0 || 6 * tilingChi p x h == (p : Int) - h))) = true := by decide

/-- THE SIGN OF THE CURVATURE BY GENUS, at every genus 0…15: positive only on the sphere (g = 0, p − h = 12), flat
    only on the torus (g = 1, p = h), negative from the double torus on (g ≥ 2, h − p = 12g − 12). -/
theorem curvature_sign_by_genus :
    (List.range 16).all (fun g =>
      (decide (0 < 6 * chi g) == (g == 0)) && (6 * chi g == 0) == (g == 1) && (decide (6 * chi g < 0) == decide (2 ≤ g))
      && 6 * chi g == 12 - 12 * (g : Int)) = true := by decide

/-- The curved cases realised: the dodecahedron (12 pentagons) and the C₆₀ fullerene (12 pentagons, 20 hexagons) close
    the sphere; a pentagon–heptagon pair keeps the torus flat; twelve heptagons with hexagons close THIS CORPUS's
    double torus, χ = −2. -/
theorem hexagon_tilings_close_each_curved_case :
    tilingChi 12 0 0 = chi 0 ∧ tilingChi 12 20 0 = chi 0 ∧ tilingChi 1 4 1 = chi 1 ∧ tilingChi 0 6 12 = chi 2 := by decide

end Formal.Poincare
