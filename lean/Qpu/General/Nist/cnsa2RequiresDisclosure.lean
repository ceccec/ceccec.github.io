
namespace Nist

/-- Kernel-decidable predicate checking whether coordinated disclosure is required for preserved hazards or vulnerabilities. -/
def cnsa2RequiresDisclosure (specHazards implVulns targetFindings : Nat) : Bool :=
  decide (0 < specHazards + implVulns + targetFindings)



end Nist
