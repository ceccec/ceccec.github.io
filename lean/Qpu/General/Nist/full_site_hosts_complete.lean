
namespace Nist

theorem full_site_hosts_complete :
    fullSiteHosts.length = 20 ∧ fullSiteHosts.Nodup ∧
    siteHosts.length ≤ fullSiteHosts.length := by decide +kernel

end Nist
