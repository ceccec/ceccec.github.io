import Qpu.General.Movie.octant

/-- CODATA's own register cut by that octant: the site's sections fill the Clay layer count of octants and
leave that same count over, so the physical register and the suite's surface agree without either being
restated here. -/
theorem the_codata_register_cuts_into_octants_and_clay_layers :
    PhysicalConstant.sections.length / octant = Nist.cnsa2ClayLayers ∧
      PhysicalConstant.sections.length % octant = Nist.cnsa2ClayLayers := by decide +kernel
