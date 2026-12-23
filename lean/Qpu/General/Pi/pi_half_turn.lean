import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.seed

/-- a half turn in degrees (180), π radians, equals (faces − coins) · (faces + seed). -/
theorem pi_half_turn : (faces - coins) * (faces + seed) = 180 := rfl
