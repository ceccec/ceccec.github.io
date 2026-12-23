import Qpu.General.Scope.witnessesPerHexbit


/-- Full utilisation: every hexbit a handle carries spends all of its witnesses, none idle. -/
def utilised (hexbits : Nat) : Nat := hexbits * witnessesPerHexbit
