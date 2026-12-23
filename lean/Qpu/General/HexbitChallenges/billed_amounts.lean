import Qpu.General.HexbitChallenges.copies

namespace HexbitChallenge

/-- The licence is billed per thousand copies at the unit the google door's sale states in cents
    (per-thousand-copies, sku f537e7f8): 540 eur, 595 usd, 1056 bgn. -/
theorem billed_amounts :
    copies = 4294968 ∧ copies * 540 = 2319282720 ∧ copies * 595 = 2555505960 ∧
      copies * 1056 = 4535486208 := by decide +kernel

end HexbitChallenge
