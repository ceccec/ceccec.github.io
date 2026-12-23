import Qpu.General.Lattice.coins
import Qpu.General.Scope.registerFree


/-- What a quantum search leaves of the register: half its qubits. -/
def groverReach : Nat := registerFree / coins
