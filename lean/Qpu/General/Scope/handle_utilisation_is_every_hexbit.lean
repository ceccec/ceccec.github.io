import Qpu.General.Scope.handleHexbits
import Qpu.General.Scope.utilised
import Qpu.General.Scope.witnessesPerHexbit

theorem handle_utilisation_is_every_hexbit : utilised handleHexbits = handleHexbits * witnessesPerHexbit := by decide +kernel
