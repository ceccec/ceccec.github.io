import Qpu.General.MlDsa.k

namespace Vocabulary

/-- The population left after `k` half-lives. -/
def remaining (population k : Nat) : Nat := population / 2 ^ k



end Vocabulary
