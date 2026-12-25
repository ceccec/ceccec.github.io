

/-- Every register NIST and CODATA decide here, in one vector. -/
def reflected : List Nat :=
  [Nist.pillars.length, Nist.topics.length, Nist.educationPrograms.length, Nist.laboratories.length,
    Nist.majorPrograms.length, Nist.publicDataFamilies.length, Nist.crossVerifyDomains.length,
    Nist.registries.length, Nist.audiences.length, Nist.siteHosts.length, Nist.uuidnaMirrors.length,
    Nist.globalRegions.length, Nist.globalCyberFrameworks.length, Nist.cipmRmos.length,
    Nist.globalNmis.length, Nist.complianceGoals.length, Nist.cnsa2SelfAuditCases.length,
    Nist.cnsa2SpecHazards.length, Nist.cnsa2ApprovedAlgorithms.length,
    Nist.cnsa2DisclosureAgencies.length, Nist.cnsa3CoinPatches.length,
    Nist.fips140_3SecurityAreas.length, Nist.fips140_3FsmStates.length, Nist.fips140_3Roles.length,
    Nist.fips140_3NvBackends.length, Nist.fips140_3CastAlgorithms.length,
    Nist.fips140_3PctAlgorithms.length, Nist.labDisciplines.length, Nist.fullSitePaths.length,
    Nist.fullSiteHosts.length, Nist.codataSitePaths.length, Nist.codataSiteHosts.length,
    Nist.codataWpTypes.length, Nist.codataSitemapShards.length, PhysicalConstant.sections.length]

/-- Every register under the name it answers to, in the order the vector reflects them: a length read by counting
to a position is a length nobody reads, so each one stands beside what it counts. -/
def reflectedNamed : List (String × Nat) :=
  [ ("pillars", Nist.pillars.length)
  , ("topics", Nist.topics.length)
  , ("educationPrograms", Nist.educationPrograms.length)
  , ("laboratories", Nist.laboratories.length)
  , ("majorPrograms", Nist.majorPrograms.length)
  , ("publicDataFamilies", Nist.publicDataFamilies.length)
  , ("crossVerifyDomains", Nist.crossVerifyDomains.length)
  , ("registries", Nist.registries.length)
  , ("audiences", Nist.audiences.length)
  , ("siteHosts", Nist.siteHosts.length)
  , ("uuidnaMirrors", Nist.uuidnaMirrors.length)
  , ("globalRegions", Nist.globalRegions.length)
  , ("globalCyberFrameworks", Nist.globalCyberFrameworks.length)
  , ("cipmRmos", Nist.cipmRmos.length)
  , ("globalNmis", Nist.globalNmis.length)
  , ("complianceGoals", Nist.complianceGoals.length)
  , ("cnsa2SelfAuditCases", Nist.cnsa2SelfAuditCases.length)
  , ("cnsa2SpecHazards", Nist.cnsa2SpecHazards.length)
  , ("cnsa2ApprovedAlgorithms", Nist.cnsa2ApprovedAlgorithms.length)
  , ("cnsa2DisclosureAgencies", Nist.cnsa2DisclosureAgencies.length)
  , ("cnsa3CoinPatches", Nist.cnsa3CoinPatches.length)
  , ("fips140_3SecurityAreas", Nist.fips140_3SecurityAreas.length)
  , ("fips140_3FsmStates", Nist.fips140_3FsmStates.length)
  , ("fips140_3Roles", Nist.fips140_3Roles.length)
  , ("fips140_3NvBackends", Nist.fips140_3NvBackends.length)
  , ("fips140_3CastAlgorithms", Nist.fips140_3CastAlgorithms.length)
  , ("fips140_3PctAlgorithms", Nist.fips140_3PctAlgorithms.length)
  , ("labDisciplines", Nist.labDisciplines.length)
  , ("fullSitePaths", Nist.fullSitePaths.length)
  , ("fullSiteHosts", Nist.fullSiteHosts.length)
  , ("codataSitePaths", Nist.codataSitePaths.length)
  , ("codataSiteHosts", Nist.codataSiteHosts.length)
  , ("codataWpTypes", Nist.codataWpTypes.length)
  , ("codataSitemapShards", Nist.codataSitemapShards.length)
  , ("PhysicalConstant.sections", PhysicalConstant.sections.length) ]
