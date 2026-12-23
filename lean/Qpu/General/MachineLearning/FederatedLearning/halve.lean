
namespace Qpu.Federated

/-- `r` rounds of halving the loss. -/
def halve : Nat → Nat → Nat
  | 0, L => L
  | r + 1, L => halve r (L / 2)






end Qpu.Federated
