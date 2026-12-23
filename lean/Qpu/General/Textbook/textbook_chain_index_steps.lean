import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i

/-- a chain steps by one index at a time: with truncated subtraction (ℕ among its models), a step k from index i is k, (i + k) − i = k, here k = 1. From Mathlib's `add_tsub_cancel_left` (examples: none yet) -/
theorem textbook_chain_index_steps {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (i k : α) : i + k - i = k := add_tsub_cancel_left i k
