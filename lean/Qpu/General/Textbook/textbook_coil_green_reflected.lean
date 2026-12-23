import Qpu.General.Textbook.textbook_coil_green

/-- textbook_coil_green reflected by its shape, equality (examples: css-coil, algorithm-factor-test-integer) -/
@[reflection] theorem textbook_coil_green_reflected (σ : Nat) : σ - (120) = σ - (432 % 360 + 432 / 9) := congrArg (σ - ·) (Eq.symm (textbook_coil_green))
