import Qpu.General.Mint.mint


def sympProd : Nat → Nat | 0 => 1 | j + 1 => (mint (2 * (j + 1)) - 1) * sympProd j
