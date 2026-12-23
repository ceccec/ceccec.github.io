import Qpu.General.Sha3.b

/-- tools partitioned over toolboxes number the sum over the toolboxes of each one's tools. From Mathlib's `Fintype.card_sigma` (examples: extend-out) -/
theorem textbook_mcp_tools_by_toolbox {Toolbox : Type} [Fintype Toolbox] (Tool : Toolbox → Type) [∀ b, Fintype (Tool b)] :
  Fintype.card (Σ b, Tool b) = ∑ b, Fintype.card (Tool b) := Fintype.card_sigma
