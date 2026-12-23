import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.trinity_entanglement_scaling

/-- Full 122-qubit UUID register trinity entanglement balance: every Bell pair of the 122-qubit register
participates in 120 GHZ trinities (`trinity_entanglement_scaling`, `choose_fast_step`). -/
theorem register_122_trinity_entanglement :
    3 * choose 122 3 = (122 - 2) * choose 122 2 ∧ 2 * choose 122 2 = 122 * (122 - 1) :=
  trinity_entanglement_scaling 122
