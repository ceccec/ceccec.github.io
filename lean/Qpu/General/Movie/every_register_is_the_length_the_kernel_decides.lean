import Qpu.General.Movie.reflected

/-- Every register is the length the kernel decides it to be, under the name it answers to, and the bare vector is
those same lengths in that same order: a row of integers can only be read by counting, and the nineteenth entry of
one survived an edit of the list it counts because counting is what nobody does. -/
theorem every_register_is_the_length_the_kernel_decides :
    reflectedNamed =
      [ ("pillars", 7)
      , ("topics", 27)
      , ("educationPrograms", 7)
      , ("laboratories", 6)
      , ("majorPrograms", 5)
      , ("publicDataFamilies", 16)
      , ("crossVerifyDomains", 14)
      , ("registries", 16)
      , ("audiences", 4)
      , ("siteHosts", 11)
      , ("uuidnaMirrors", 8)
      , ("globalRegions", 9)
      , ("globalCyberFrameworks", 15)
      , ("cipmRmos", 6)
      , ("globalNmis", 16)
      , ("complianceGoals", 4)
      , ("cnsa2SelfAuditCases", 16)
      , ("cnsa2SpecHazards", 6)
      , ("cnsa2ApprovedAlgorithms", 7)
      , ("cnsa2DisclosureAgencies", 18)
      , ("cnsa3CoinPatches", 8)
      , ("fips140_3SecurityAreas", 11)
      , ("fips140_3FsmStates", 6)
      , ("fips140_3Roles", 4)
      , ("fips140_3NvBackends", 5)
      , ("fips140_3CastAlgorithms", 16)
      , ("fips140_3PctAlgorithms", 6)
      , ("labDisciplines", 12)
      , ("fullSitePaths", 88)
      , ("fullSiteHosts", 20)
      , ("codataSitePaths", 63)
      , ("codataSiteHosts", 8)
      , ("codataWpTypes", 13)
      , ("codataSitemapShards", 4)
      , ("PhysicalConstant.sections", 63) ]
      ∧ reflected = reflectedNamed.map Prod.snd := by decide +kernel
