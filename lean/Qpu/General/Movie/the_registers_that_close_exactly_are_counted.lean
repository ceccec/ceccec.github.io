import Qpu.General.Movie.octant

/-- The gap the surface shows, counted rather than claimed away: ten registers close on the octant
exactly and twenty-five leave a remainder. -/
theorem the_registers_that_close_exactly_are_counted :
    (reflected.filter (fun len => len % octant == 0)).length = 10 ∧
      (reflected.filter (fun len => len % octant != 0)).length = 25 := by decide +kernel
