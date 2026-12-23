import Qpu.General.MachineLearning.ExplainableAI.vadd
import Qpu.General.MachineLearning.ProgramSynthesis.propagate

namespace Qpu.Xai

def propagate (splits : List (List Nat)) : List Nat := splits.foldl vadd []




end Qpu.Xai
