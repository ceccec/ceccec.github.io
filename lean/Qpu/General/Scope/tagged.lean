import Qpu.General.Scope.witnessesPerHexbit


def tagged (formula input : Nat) : Nat := formula * witnessesPerHexbit + input
