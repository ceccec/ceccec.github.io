import Qpu.General.Lattice.seed
import Qpu.General.Movie.carries
import Qpu.General.Scope.witnessesPerHexbit

/-- Mounting adds no demand: whatever site a call arrives at it carries the same faces, so a site is
served by handing its params and never by holding a gate of its own. -/
theorem mounting_a_site_adds_no_demand :
    ∀ site < witnessesPerHexbit, carries site = carries (seed - seed) := by decide +kernel
