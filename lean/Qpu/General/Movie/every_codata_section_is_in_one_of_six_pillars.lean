
/-- CODATA's own cover: its sections fall into six distinct pillars and no section sits outside them, so
the CODATA side is reflected whole and not by its section count alone. -/
theorem every_codata_section_is_in_one_of_six_pillars :
    (PhysicalConstant.sections.map (fun s => s.2)).eraseDups.length = 6 := by decide +kernel
