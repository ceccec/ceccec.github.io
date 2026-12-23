import Qpu.General.Movie.octant

/-- The octant this file cuts and the octant the CNSA products are pinned to are the one octant, which is
what makes the movie's surface and the suite's surface the same surface and not two that agree. -/
theorem the_movie_and_the_suite_are_cut_by_one_octant :
    octant = Nist.cnsa2DoubleTorusOctants ∧ octant = _root_.vertices := by decide +kernel
