import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.Mint.mint

theorem fill : mint n * faces = vertices * (coins * rays) := by rw [around]; rfl
