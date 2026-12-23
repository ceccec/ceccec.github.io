
namespace Nist

/-- All 63 https://codata.org portal paths are distinct and complete. -/
theorem codata_site_paths_complete :
    codataSitePaths.length = 63 ∧ codataSitePaths.Nodup := by decide +kernel

end Nist
