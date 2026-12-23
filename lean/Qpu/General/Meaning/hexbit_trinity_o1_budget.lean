import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.trinity_entanglement_scaling

/-- `O(1)` Bell-pair and GHZ-trinity entanglement budget for any `h`-hexbit (`4 * h`-qubit) register
(`trinity_entanglement_scaling`). -/
theorem hexbit_trinity_o1_budget (h : Nat) :
    3 * choose (4 * h) 3 = (4 * h - 2) * choose (4 * h) 2 ∧ 2 * choose (4 * h) 2 = (4 * h) * (4 * h - 1) :=
  trinity_entanglement_scaling (4 * h)
