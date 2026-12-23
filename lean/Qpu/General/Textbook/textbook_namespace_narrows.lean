import Qpu.Information.Qubit.held
import Qpu.Physics.Laureate.named

/-- a namespace narrows a credential, never widens it: the meet of what the request named and what the user held lies below what the user held. From Mathlib's `inf_le_right` (examples: leads-client) -/
theorem textbook_namespace_narrows {α : Type*} [SemilatticeInf α] (named held : α) : named ⊓ held ≤ held := inf_le_right
