import Qpu.General.CnsaStress.lengths

namespace CnsaStress

/-- Every length is the value its own product decides. -/
theorem every_ported_length_is_the_value_its_product_decides :
    lengths = [1184, 1088, 2592, 4627, 64, 2500, 2144, 1216, 1120, 16, 128, 57, 114, 1600, 24, 16,
      1000, 64, 96, 32] := by decide +kernel

end CnsaStress
