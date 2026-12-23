
namespace Vocabulary

/-- Twice the dephasing rate, from the relaxation rate and the pure dephasing rate. -/
def twiceDephasing (relaxation pure : Nat) : Nat := relaxation + 2 * pure



end Vocabulary
