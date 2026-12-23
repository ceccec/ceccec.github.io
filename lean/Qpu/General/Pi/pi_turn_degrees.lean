import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.plane

/-- a full turn in degrees (360) equals (faces − coins) · (plane + coins). -/
theorem pi_turn_degrees : (faces - coins) * (plane + coins) = 360 := rfl
