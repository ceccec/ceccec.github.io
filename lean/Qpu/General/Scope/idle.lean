import Qpu.General.Scope.witnessesPerHexbit


/-- What a partial hexbit leaves idle: the witnesses it did not spend. -/
def idle (spent : Nat) : Nat := witnessesPerHexbit - spent
