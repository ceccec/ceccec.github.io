
namespace Thousand

/-- Inverse mixed-radix ranking from exponent vector `ds` back to the linear product index. -/
def mixedRadixRank : List Nat → List Nat → Nat
  | r :: rs, d :: ds => d + r * mixedRadixRank rs ds
  | _, _ => 0








end Thousand
