
namespace Qpu.Xai

/-- Pointwise order on inputs of equal length. -/
def Le : List Int → List Int → Prop
  | x :: xs, y :: ys => x ≤ y ∧ Le xs ys
  | [], [] => True
  | [], _ :: _ => False
  | _ :: _, [] => False




end Qpu.Xai
