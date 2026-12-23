import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_fast_step

/-- Every Bell pair inside a `t`-qubit register sits in `t - 2` GHZ trinities, proved directly in `O(1)` from
`choose_fast_step` (`choose_fast_step`). -/
theorem qubit_pair_trinity_incidence (t : Nat) :
    3 * choose t 3 = (t - 2) * choose t 2 :=
  choose_fast_step t 2
