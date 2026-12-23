import Qpu.General.Movie.reflected

/-- Every register is the length the kernel decides it to be: the whole vector pinned, so no register is
reflected on a figure typed from memory. -/
theorem every_register_is_the_length_the_kernel_decides :
    reflected = [7, 27, 7, 6, 5, 16, 14, 16, 4, 11, 8, 9, 15, 6, 16, 4, 16, 6, 8, 18, 8, 11, 6, 4, 5,
      16, 6, 12, 88, 20, 63, 8, 13, 4, 63] := by decide +kernel
