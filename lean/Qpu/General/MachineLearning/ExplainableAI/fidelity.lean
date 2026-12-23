import Qpu.Processing.QuantumGate.g

namespace Qpu.Xai

/-- Fidelity of a surrogate `g` to `f`: the number of data points on which they agree. -/
def fidelity (f g : List Int → Int) (data : List (List Int)) : Nat :=
  (data.filter (fun x => decide (f x = g x))).length




end Qpu.Xai
