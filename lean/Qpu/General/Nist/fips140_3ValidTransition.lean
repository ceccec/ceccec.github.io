
namespace Nist

/-- Decidable transition matrix for the 6-state FIPS 140-3 finite state machine. -/
def fips140_3ValidTransition (fromState toState : String) : Bool :=
  (fromState == "POWER_OFF" && (toState == "POWER_ON_SELF_TEST" || toState == "ZEROIZED")) ||
  (fromState == "POWER_ON_SELF_TEST" && (toState == "OPERATIONAL_APPROVED" || toState == "CRITICAL_ERROR" || toState == "ZEROIZED")) ||
  (fromState == "OPERATIONAL_APPROVED" && (toState == "OPERATIONAL_NON_APPROVED" || toState == "CRITICAL_ERROR" || toState == "ZEROIZED" || toState == "POWER_OFF")) ||
  (fromState == "OPERATIONAL_NON_APPROVED" && (toState == "CRITICAL_ERROR" || toState == "ZEROIZED" || toState == "POWER_OFF")) ||
  (fromState == "CRITICAL_ERROR" && (toState == "POWER_OFF" || toState == "ZEROIZED")) ||
  (fromState == "ZEROIZED" && toState == "POWER_OFF")


end Nist
