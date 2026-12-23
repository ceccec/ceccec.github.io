import Qpu.Physics.EnergyGap.boltzmann


def thermal (millikelvin : Nat) : Nat := boltzmann * millikelvin * 10
