import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Movie.octant

/-- The two handles of the double torus over its octant come to the register's own faces and coins, so the
surface's genus is what makes the per-site view injective rather than a structure beside it. -/
theorem the_double_torus_carries_two_handles_over_the_octant :
    coins * octant = faces + coins ∧ octant + octant = faces + coins := by decide +kernel
