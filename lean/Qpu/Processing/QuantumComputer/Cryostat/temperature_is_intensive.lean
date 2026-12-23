import Qpu.General.Lattice.n

namespace Cryostat

/-- A system at temperature `T` cut into `n` parts leaves every part at `T`, by `List.eq_of_mem_replicate`: temperature is
    intensive, so dividing it by a count of parts or of states gives the temperature of no part. -/
theorem temperature_is_intensive (n T : Nat) : ∀ x ∈ List.replicate n T, x = T :=
  fun _ hx => List.eq_of_mem_replicate hx

end Cryostat
/-- info: 'Cryostat.temperature_is_intensive' depends on axioms: [propext] -/
#guard_msgs in #print axioms Cryostat.temperature_is_intensive
