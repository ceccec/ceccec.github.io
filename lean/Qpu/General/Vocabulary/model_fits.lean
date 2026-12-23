import Qpu.General.Vocabulary.model

namespace Vocabulary

/-- 3.1.1 model: the model with parameter three reproduces every observation. -/
theorem model_fits : (observations.all fun (x, y) => model 3 x == y) = true := by decide

end Vocabulary
