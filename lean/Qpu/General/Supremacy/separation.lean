import Qpu.General.Sha3.b

namespace Supremacy

theorem separation {tq b tc : Nat} (hq : tq ≤ b) (hc : b < tc) : tq < tc := lt_of_le_of_lt hq hc

end Supremacy
