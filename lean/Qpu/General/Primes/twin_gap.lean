import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

/-- the twin-prime gap (2) is coins: (faces − seed) − (faces − n) = coins. -/
theorem twin_gap : (faces - seed) - (faces - n) = coins := rfl
