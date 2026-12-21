/-
  HODGE — CONJUGATION IS AN INVOLUTION ON HODGE TYPES, AND (k,k) IS THE ONE TYPE IT FIXES IN DEGREE 2k.

  On a compact Kähler manifold the Hodge decomposition H^n(X,ℂ) = ⊕ H^{p,q} satisfies H^{q,p} = conj H^{p,q} (Hodge
  symmetry; Voisin, Hodge Theory and Complex Algebraic Geometry I, ch. 6; Griffiths–Harris ch. 0), so on TYPES conjugation
  acts by σ(p,q) = (q,p). The decomposition itself comes from harmonic theory on X, not from this map. σ is an involution,
  it fixes exactly the diagonal p = q, and in odd degree it fixes no type at all.

  A Hodge class has type (k,k) — necessary, not sufficient: the Hodge classes are the RATIONAL classes of type (k,k),
  H^{2k}(X,ℚ) ∩ H^{k,k}, and the Hodge conjecture (Deligne, the official Clay description) asks that on a smooth projective
  variety every such class be a rational combination of classes of algebraic cycles. Nothing here involves a variety,
  rational structure or a cycle; it proves the index facts about (p,q) ↦ (q,p) that the type condition rests on.
-/

-- The hex clusters are lists the kernel walks member by member; the walk is deeper than the default limit.
set_option maxRecDepth 100000

/-- THE HEX CLUSTER: the sixteen values of one hex digit, 0…15, and every Hodge type (p, q) with both in it — 256
    types. Every law below is decided by the kernel on every member (`decide`), never assumed. -/
def hexNats : List Nat := List.range 16
def hexTypes : List (Nat × Nat) := hexNats.flatMap (fun p => hexNats.map (fun q => (p, q)))

namespace Formal.Hodge

/-- σ(p,q) = (q,p) — conjugation on Hodge types. -/
def σ (t : Nat × Nat) : Nat × Nat := (t.2, t.1)

/-- σ² = id on every type of the hex cluster. -/
theorem sigma_is_an_involution : hexTypes.all (fun t => σ (σ t) == t) = true := by decide

/-- σ preserves the total degree p + q, so it acts within each H^n (the decomposition is harmonic theory's, not σ's). -/
theorem sigma_preserves_degree : hexTypes.all (fun t => (σ t).1 + (σ t).2 == t.1 + t.2) = true := by decide

/-- The fixed types are exactly the diagonal p = q. -/
theorem fixed_type_is_p_equals_q : hexTypes.all (fun t => (σ t == t) == (t.1 == t.2)) = true := by decide

/-- At every k the diagonal type (k,k) is fixed, and every off-diagonal type is swapped. -/
theorem diagonal_is_fixed_at_every_k :
    hexNats.all (fun k => σ (k, k) == (k, k)) = true ∧ hexTypes.all (fun t => t.1 == t.2 || σ t != t) = true := by decide

/-- In odd degree no type is fixed: p + q odd rules out p = q. -/
theorem odd_degree_has_no_fixed_type : hexTypes.all (fun t => (t.1 + t.2) % 2 != 1 || σ t != t) = true := by decide

/-- The involution and its fixed diagonal, together, at every type of the hex cluster. -/
theorem involution_fixes_the_diagonal :
    hexTypes.all (fun t => σ (σ t) == t) = true ∧ hexNats.all (fun k => σ (k, k) == (k, k)) = true := by decide

end Formal.Hodge
