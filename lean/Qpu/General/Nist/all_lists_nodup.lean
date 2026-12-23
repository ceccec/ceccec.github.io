
namespace Nist

/-- Every NIST and global registry list is duplicate-free (`List.Nodup`). -/
theorem all_lists_nodup :
    pillars.Nodup ∧
    topics.Nodup ∧
    educationPrograms.Nodup ∧
    laboratories.Nodup ∧
    majorPrograms.Nodup ∧
    publicDataFamilies.Nodup ∧
    crossVerifyDomains.Nodup ∧
    registries.Nodup ∧
    audiences.Nodup ∧
    siteHosts.Nodup ∧
    uuidnaMirrors.Nodup ∧
    globalRegions.Nodup ∧
    globalCyberFrameworks.Nodup ∧
    cipmRmos.Nodup ∧
    globalNmis.Nodup ∧
    complianceGoals.Nodup := by
  decide

end Nist
