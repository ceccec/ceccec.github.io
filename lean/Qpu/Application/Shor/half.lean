import Qpu.Application.Shor.period
import Qpu.General.Koblitz.powMod


def half (a m : Nat) : Nat := powMod a (period a m / 2) m
