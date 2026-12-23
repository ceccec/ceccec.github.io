import Qpu.General.Lattice.cube
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

theorem crypto : fused = faces * mint (vertices * hexbit + seed) := by rw [← cube]; exact quantum
