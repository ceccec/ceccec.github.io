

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
