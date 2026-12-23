
namespace Nist

/-- The eleven ISO/IEC 19790:2012 security requirement areas for FIPS 140-3 CMVP/CSTL validation. -/
def fips140_3SecurityAreas : List String :=
  [ "module-specification"
  , "module-interfaces"
  , "roles-services-auth"
  , "software-firmware-security"
  , "operational-environment"
  , "physical-security-hsm"
  , "non-invasive-security"
  , "ssp-management-zeroization-drbg"
  , "self-tests-cast-pct"
  , "life-cycle-assurance-fsm"
  , "mitigation-nv-monotonic-counters" ]


end Nist
