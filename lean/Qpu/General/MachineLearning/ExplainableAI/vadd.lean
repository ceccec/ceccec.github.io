import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- Add two rows, padding the shorter with zeros. -/
def vadd : List Nat → List Nat → List Nat
  | [], v => v
  | u, [] => u
  | a :: u, b :: v => (a + b) :: vadd u v




end Qpu.Xai
