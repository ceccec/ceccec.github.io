import Qpu.General.Lattice.handleQubits
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- One handle alone is not the floor: it stands a vertex's share of the way, so the crossing is the
whole of the difference. -/
theorem one_handle_is_not_the_floor :
    handleQubits < mint vertices ∧ mint vertices / handleQubits = vertices := by decide
