import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.trinity_entanglement_scaling

/-- A full 4-qubit hexbit partitions its 6 Bell pairs across 4 GHZ trinities with uniform 2-fold coverage
(`trinity_entanglement_scaling`, `choose_fast_step`). -/
theorem hexbit_trinity_entanglement_complete :
    3 * choose 4 3 = (4 - 2) * choose 4 2 ∧ 2 * choose 4 2 = 4 * (4 - 1) :=
  trinity_entanglement_scaling 4
