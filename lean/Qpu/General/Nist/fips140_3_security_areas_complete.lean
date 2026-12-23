
namespace Nist

theorem fips140_3_security_areas_complete :
    fips140_3SecurityAreas.length = 11 ∧ fips140_3SecurityAreas.Nodup ∧
    fips140_3Roles.length = 4 ∧ fips140_3Roles.Nodup := by decide +kernel

end Nist
