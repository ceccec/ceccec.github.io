
namespace Sha3

/-- The linear feedback register of §3.2.5, over `x ^ 8 + x ^ 6 + x ^ 5 + x ^ 4 + 1`. -/
def lfsr : Nat → Nat
  | 0 => 1
  | t + 1 => let s := lfsr t * 2; if 256 ≤ s then s ^^^ 0x171 else s


end Sha3
