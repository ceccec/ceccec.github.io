
namespace Millennium

/-- P versus NP stated on Mathlib's `Turing.TM2ComputableInPolyTime` and `Polynomial.eval`, witnessed by `em`: it holds or fails. A
solution proves it or its negation. -/
theorem pEqualsNP_stated : PEqualsNP ∨ ¬PEqualsNP := em _

end Millennium
