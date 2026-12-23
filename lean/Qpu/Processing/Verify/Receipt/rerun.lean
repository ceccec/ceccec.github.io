import Qpu.General.MachineLearning.ProgramSynthesis.eval

namespace Qpu.Verify.Receipt

/-- Cost of re-running the full evaluation every time. -/
def rerun (runs eval : Nat) : Nat := runs * eval


end Qpu.Verify.Receipt
