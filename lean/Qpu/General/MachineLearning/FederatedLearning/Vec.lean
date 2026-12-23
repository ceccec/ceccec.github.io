import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- A model update: an integer vector of dimension `d`. -/
abbrev Vec (d : Nat) := Fin d → Int


end Qpu.Federated
