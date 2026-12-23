import Qpu.Application.Qaoa.qaoaX
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.Lattice.rays

/-- Qaoa, Shor meet at 49. -/
theorem relation_49 : qaoaZz rays rays = qaoaX rays rays := rfl
