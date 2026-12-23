
/-- textbook_bill_covered reflected by its shape, CODATA's own figures read back out of the pinned rows (examples: repository-predeploy, textbook-bill-covered) -/
@[reflection] theorem textbook_bill_covered_reflected : (683) = PhysicalConstant.mantissa PhysicalConstant.luminous_efficacy_row ∧ (299792458) = PhysicalConstant.mantissa PhysicalConstant.speed_of_light_in_vacuum_row := by decide
