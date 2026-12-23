import Qpu.General.Lattice.coins
import Qpu.General.Lattice.rays


/-- PLANES: plane = coins * coins * rays is less than mint (rays + seed), and coins * rays = faces. -/
def plane : Nat := coins * coins * rays
