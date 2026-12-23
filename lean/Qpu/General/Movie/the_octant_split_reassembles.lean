import Qpu.General.MlDsa.k
import Qpu.General.Movie.octant
import Qpu.General.Scope.witnessesPerHexbit

/-- The octant split reassembles: the quotient scaled by the octant with the remainder put back gives the
index again, and the remainder is always inside the octant. `double_torus_octant_div_mod` decided, with
the octant derived from the NIST product instead of typed. -/
theorem the_octant_split_reassembles :
    ∀ k < witnessesPerHexbit, octant * (k / octant) + k % octant = k ∧ k % octant < octant := by
  decide +kernel
