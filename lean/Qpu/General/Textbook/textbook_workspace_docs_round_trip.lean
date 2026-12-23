import Qpu.General.Lattice.n

/-- a round trip that keeps the shape keeps it through any number of round trips: shape ∘ back = shape gives shape ∘ backⁿ = shape. From Mathlib's `Function.Semiconj.iterate_right` and `Function.iterate_id` (examples: google-workspace-docs, google-workspace-docs-lost) -/
theorem textbook_workspace_docs_round_trip {α β : Type*} (shape : α → β) (back : α → α) (h : ∀ x, shape (back x) = shape x) (n : ℕ) (x : α) : shape (back^[n] x) = shape x := by
  have := Function.Semiconj.iterate_right (f := shape) (ga := back) (gb := id) h n x
  rwa [Function.iterate_id] at this
