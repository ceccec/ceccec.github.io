
namespace Nist

/-- Kernel-decidable predicate checking whether an algorithm name belongs to CNSA 2.0 core. -/
def cnsa2IsApproved (alg : String) : Bool :=
  cnsa2ApprovedAlgorithms.contains alg


end Nist
