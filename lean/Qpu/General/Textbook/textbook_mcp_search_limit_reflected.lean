import Qpu.General.Textbook.textbook_mcp_search_limit

/-- textbook_mcp_search_limit reflected by its shape (examples: discover-search-request, discover-search-servers) -/
@[reflection] theorem textbook_mcp_search_limit_reflected (x : Nat) (σ : Nat) : (σ - (max 1 (min x 100)) ≤ σ - (1)) ∧ (σ - (100) ≤ σ - (max 1 (min x 100))) := ⟨Nat.sub_le_sub_left (textbook_mcp_search_limit x).1 σ, Nat.sub_le_sub_left (textbook_mcp_search_limit x).2 σ⟩
