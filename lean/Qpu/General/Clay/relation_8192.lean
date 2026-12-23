import Qpu.General.AesGcm
import Qpu.General.Lattice.faces
import Qpu.Processing.Annealing.chimera
import Qpu.Processing.Anyon.isingFusion

/-- Annealing, Anyon meet at 8192. -/
theorem relation_8192 : chimera bits = isingFusion faces := rfl
