import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Movie.octant

/-- The NIST side reflected in that same surface: the CNSA coin patches fill exactly the octant
(`Nist.cnsa3_double_torus_octant_alignment`), and two handles over them come to the register's own faces
and coins, so the suite is carried by the surface rather than sitting beside it. -/
theorem every_cnsa_patch_is_an_octant_of_the_torus :
    Nist.cnsa3CoinPatches.length = octant ∧ Nist.cnsa3CoinPatches.length * coins = faces + coins := by
  decide +kernel
