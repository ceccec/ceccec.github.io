
namespace Nist

/-- The six formal FIPS 140-3 finite state machine states. -/
def fips140_3FsmStates : List String :=
  [ "POWER_OFF"
  , "POWER_ON_SELF_TEST"
  , "OPERATIONAL_APPROVED"
  , "OPERATIONAL_NON_APPROVED"
  , "CRITICAL_ERROR"
  , "ZEROIZED" ]


end Nist
