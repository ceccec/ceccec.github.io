import Qpu.General.MlKem.q

namespace QuantumErrorCorrection

/-- the checks an error on qubit `q` trips (qubit 9 is none) -/
def flags (checks : List (List Nat)) (q : Nat) : List Bool := checks.map (·.contains q)




end QuantumErrorCorrection
