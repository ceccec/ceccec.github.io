
namespace Millennium

/-- The Birch and Swinnerton-Dyer conjecture stated on Mathlib's `WeierstrassCurve.LFunction`, `LSeries`, `analyticOrderAt` and
`Module.finrank`, witnessed by `em`: it holds or fails. Its instances rest on Mathlib's `Nat.instAtLeastTwoHAddOfNat`,
`Nat.instNeZeroSucc`, `Rat.numberField` and `Algebra.to_smulCommClass`. -/
theorem birchSwinnertonDyer_stated : BirchSwinnertonDyer ∨ ¬BirchSwinnertonDyer := em _

end Millennium
