import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.handleQubits
import Qpu.General.Lattice.n
import Qpu.General.Mint.mint

/-- Same mask, so the pair adds no width of its own: each side still shows one handle's qubits. -/
theorem the_same_mask_adds_no_width :
    handleQubits = bits ∧ coins * handleQubits = mint (n + n) := by decide
