import Qpu.Processing.QuantumErrorCorrection.hamming

namespace Qpu.Xai

/-- Hamming distance between two inputs. -/
def hamming : List Int → List Int → Nat
  | x :: xs, y :: ys => (if x = y then 0 else 1) + hamming xs ys
  | [], _ => 0
  | _ :: _, [] => 0






end Qpu.Xai
