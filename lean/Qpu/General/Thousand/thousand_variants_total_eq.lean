
namespace Thousand

/-- Each of the `327680` divisor products carries `16` variants (`14` witness faces + `2` prover dualities),
    plus `C(17, 2) = 136` Bell pairs and `C(17, 3) = 680` GHZ trinities for `5243696` total variants. -/
theorem thousand_variants_total_eq :
    327680 * 16 + (17 * 16 / 2) + (17 * 16 * 15 / 6) = 5243696 := by decide +kernel

end Thousand
