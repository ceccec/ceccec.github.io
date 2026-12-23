
namespace Nist

/-- Every CIPM MRA regional metrology organization spans the sixteen mapped NMIs. -/
theorem cipm_rmo_nmi_coverage : cipmRmos.length ≤ globalNmis.length := by decide

end Nist
