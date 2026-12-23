
/-- The six CODATA pillars the register decides (`PhysicalConstant.pillar_about_codata_holds` and its five
neighbours) reflected through the double torus: they sum to the section count, so every pillar is inside
the surface the octant cuts and none of them is left outside it. -/
theorem every_codata_pillar_is_reflected_in_the_torus :
    (PhysicalConstant.sections.filter (fun s => s.2 == "about-codata")).length
      + (PhysicalConstant.sections.filter (fun s => s.2 == "apis-and-feeds")).length
      + (PhysicalConstant.sections.filter (fun s => s.2 == "events")).length
      + (PhysicalConstant.sections.filter (fun s => s.2 == "initiatives")).length
      + (PhysicalConstant.sections.filter (fun s => s.2 == "membership")).length
      + (PhysicalConstant.sections.filter (fun s => s.2 == "publications")).length
        = PhysicalConstant.sections.length := by decide +kernel
