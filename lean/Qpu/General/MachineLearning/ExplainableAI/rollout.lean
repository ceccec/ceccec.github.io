import Qpu.General.MachineLearning.ExplainableAI.vadd
import Qpu.Physics.Operator

namespace Qpu.Xai

def rollout : List Nat → List (List Nat) → List Nat
  | a :: as, r :: rs => vadd (smul a r) (rollout as rs)
  | [], _ => []
  | _ :: _, [] => []




end Qpu.Xai
