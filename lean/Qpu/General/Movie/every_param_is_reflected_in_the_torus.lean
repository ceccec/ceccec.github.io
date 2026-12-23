import Qpu.General.Movie.octant

/-- Every param cut by the octant, quotient and remainder pinned beside it. -/
theorem every_param_is_reflected_in_the_torus :
    reflectedParams.map (fun v => (v / octant, v % octant)) =
      [(196, 0), (196, 0), (4, 0), (324, 0), (578, 3), (31, 7), (8, 0), (4, 0), (1, 4), (2, 0),
        (16, 0), (6, 0), (8, 0), (1, 0), (0, 7), (1, 4), (64, 0), (32, 0), (128, 0), (15, 2), (1, 6),
        (0, 0), (0, 0), (1, 4), (1, 4), (0, 5), (6, 2), (1, 0), (64, 0), (35184372088832, 0), (2, 4),
        (6, 7), (250, 0)] := by decide +kernel
