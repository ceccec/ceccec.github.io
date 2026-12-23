import Qpu.Physics.EnergyGap.bcs
import Qpu.Physics.EnergyGap.boltzmann
import Qpu.Physics.Laureate.planck


def gap (tc : Nat) : Nat := bcs * boltzmann * tc / planck / 10
