import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.seed

/-- Zu Chongzhi's milü 355/113: the denominator (113, prime) equals plane · hexbit + seed. -/
theorem pi_zu_den : plane * hexbit + seed = 113 := rfl
