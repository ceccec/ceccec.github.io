
/-- a release holds exactly when every one of its conditions holds, and no condition outranks another: the verdict
reads the list and nothing else, so an open condition refuses the release wherever it stands in it. Each condition is a
fact a NIST source measures and a theorem here decides — FIPS 203, FIPS 204 and FIPS 205 as csrc.nist.gov names them
(textbook_pqc_standards_three), the CVSS base scores NVD publishes (textbook_cvss_bounded, textbook_cve_id_well_formed),
the randomness beacon's 60000 ms period (textbook_beacon_period) and the CODATA table's rows — never a verdict this
kernel states of itself (examples: repository-releasable) -/
theorem textbook_release_without_preference :
    List.all [true, true, true] id = true ∧ List.all [false, true, true] id = false
      ∧ List.all [true, false, true] id = false ∧ List.all [true, true, false] id = false := by decide
