
namespace Qpu.Physics.EquivalencePrinciple

/-- Positivity of Newtonian gravitational force for positive `G`, `M`, `m` and non-zero separation `r`: gravity
between positive-mass bodies is strictly attractive (`0 < G * M * m / (r * r)`).
Proved with Mathlib's `div_pos`, `mul_pos`, `mul_self_pos`, `PosMulReflectLE.toPosMulReflectLT`,
`PosMulStrictMono.toPosMulReflectLE`, `IsStrictOrderedRing.toPosMulStrictMono`, `Rat.instIsStrictOrderedRing`,
`AddGroup.existsAddOfLE`, `IsStrictOrderedRing.toMulPosStrictMono`,
`IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`,
`AddGroup.addLeftReflectLE_of_addLeftMono`, `Rat.instAddLeftMono` and `contravariant_lt_of_covariant_le`. -/
theorem newton_attractive_sign (G M m r : ℚ)
    (hG : 0 < G) (hM : 0 < M) (hm : 0 < m) (hr : r ≠ 0) :
    0 < G * M * m / (r * r) :=
  div_pos (mul_pos (mul_pos hG hM) hm) (mul_self_pos.mpr hr)

end Qpu.Physics.EquivalencePrinciple
