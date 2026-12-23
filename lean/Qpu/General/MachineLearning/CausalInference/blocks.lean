import Qpu.General.Sha3.w

namespace Qpu.CausalInference

def blocks (z : List Nat) : List Nat → Prop
  | [] => False
  | w :: _ => w ∈ z



end Qpu.CausalInference
