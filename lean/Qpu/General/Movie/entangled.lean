import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites


def entangled (sites : Nat) : Nat := sites * witnessesPerHexbit
