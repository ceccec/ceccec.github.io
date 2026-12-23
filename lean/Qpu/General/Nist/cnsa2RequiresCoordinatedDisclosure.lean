
namespace Nist

/-- Coordinated disclosure separated from the specification: a hazard the governing standard documents needs none, a discovered implementation vulnerability or a target finding does. -/
def cnsa2RequiresCoordinatedDisclosure (implVulns targetFindings : Nat) : Bool :=
  decide (0 < implVulns + targetFindings)



end Nist
