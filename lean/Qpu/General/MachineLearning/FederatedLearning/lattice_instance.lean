import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit

namespace Qpu.Federated

/-- Labelled lattice instance: `faces = 14` clients tolerate `hexbit = 4` malicious ones, `3·4 < 14`. -/
theorem lattice_instance : 3 * hexbit < faces := by decide

end Qpu.Federated
