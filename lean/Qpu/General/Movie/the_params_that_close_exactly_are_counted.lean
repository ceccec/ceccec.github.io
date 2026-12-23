import Qpu.General.Movie.octant

/-- The params' own gap, counted: twenty close on the octant exactly and thirteen leave a remainder. -/
theorem the_params_that_close_exactly_are_counted :
    (reflectedParams.filter (fun v => v % octant == 0)).length = 20 ∧
      (reflectedParams.filter (fun v => v % octant != 0)).length = 13 := by decide +kernel
