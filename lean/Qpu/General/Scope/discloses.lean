import Qpu.General.Scope.addressBytes


/-- What a proof of concept discloses of a record of `recordBytes`: its address, never the record it was found in. -/
def discloses (_recordBytes : Nat) : Nat := addressBytes
