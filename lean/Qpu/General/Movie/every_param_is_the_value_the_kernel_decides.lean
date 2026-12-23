import Qpu.General.Movie.reflectedParams

/-- Every param is the value the kernel derives, pinned whole. -/
theorem every_param_is_the_value_the_kernel_decides :
    reflectedParams = [1568, 1568, 32, 2592, 4627, 255, 64, 32, 12, 16, 128, 48, 64, 8, 7, 12, 512,
      256, 1024, 122, 14, 0, 0, 12, 12, 5, 50, 8, 512, 281474976710656, 20, 55, 2000] := by
  decide +kernel
