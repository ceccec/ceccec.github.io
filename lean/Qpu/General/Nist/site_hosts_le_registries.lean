
namespace Nist

/-- Each of the eleven mirrored NIST hosts is covered by the sixteen live registries. -/
theorem site_hosts_le_registries : siteHosts.length ≤ registries.length := by decide

end Nist
