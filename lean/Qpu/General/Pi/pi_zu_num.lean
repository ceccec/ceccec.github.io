import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.seed

/-- Zu Chongzhi's milü 355/113: the numerator (355) equals plane · (faces − seed) − n · n. -/
theorem pi_zu_num : plane * (faces - seed) - n * n = 355 := rfl
