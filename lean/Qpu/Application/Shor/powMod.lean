import Qpu.Application.Shor.powModAux
import Qpu.General.Koblitz.powMod


def powMod (a e m : Nat) : Nat := powModAux e a m (1 % m)
