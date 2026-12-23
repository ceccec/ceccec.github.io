import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.g

namespace Iso

/-- The numbering is whole: every group runs from one to its last term, in order, with no gap and no repeat. -/
theorem clauses_numbered :
    clauses.map (fun c => (c.group, c.index)) =
      groups.flatMap (fun (g, _, n) => (List.range n).map fun i => (g, i + 1)) := by decide

end Iso
