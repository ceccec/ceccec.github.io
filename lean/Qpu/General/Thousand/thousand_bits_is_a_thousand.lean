import Qpu.General.Thousand.thousandBits

namespace Thousand

/-- The naming moves no value. The bound's base is `coins`, which `coins_two` decides is two, and its exponent is `thousandBits`, which this
theorem decides is a thousand, so `bound` is two to the thousandth as it always was. The product itself is not decided here: Lean guards an
exponent above 256, and forcing a thousand-bit evaluation would cost what the lazy definition never spent. -/
theorem thousand_bits_is_a_thousand : thousandBits = 1000 := by decide

end Thousand
