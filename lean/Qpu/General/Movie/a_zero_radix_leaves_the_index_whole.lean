import Qpu.General.Lattice.seed
import Qpu.General.MlDsa.k
import Qpu.General.Scope.witnessesPerHexbit

/-- A zero radix leaves the gap index whole and its quotient none, so the surface has no singularity at
the head: `thousand_div_zero_double_torus` decided over the span, with the zero written as the register's
own cancellation rather than typed. -/
theorem a_zero_radix_leaves_the_index_whole :
    ∀ k < witnessesPerHexbit, k / (seed - seed) = seed - seed ∧ k % (seed - seed) = k := by decide +kernel
