
namespace Nist

/-- All 8 https://codata.org ecosystem hosts are distinct and complete. -/
theorem codata_site_hosts_complete :
    codataSiteHosts.length = 8 ∧ codataSiteHosts.Nodup := by decide +kernel

end Nist
