import Qpu.General.Movie.octant

/-- Every register cut by the octant, quotient and remainder pinned together: the double torus's own
decomposition of the whole NIST and CODATA surface, with nothing left out. -/
theorem every_register_is_reflected_in_the_torus :
    reflected.map (fun len => (len / octant, len % octant)) =
      [(0, 7), (3, 3), (0, 7), (0, 6), (0, 5), (2, 0), (1, 6), (2, 0), (0, 4), (1, 3), (1, 0), (1, 1),
        (1, 7), (0, 6), (2, 0), (0, 4), (2, 0), (0, 6), (1, 0), (2, 2), (1, 0), (1, 3), (0, 6), (0, 4),
        (0, 5), (2, 0), (0, 6), (1, 4), (11, 0), (2, 4), (7, 7), (1, 0), (1, 5), (0, 4), (7, 7)] := by
  decide +kernel
