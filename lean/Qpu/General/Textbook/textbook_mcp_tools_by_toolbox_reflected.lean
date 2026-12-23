import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_mcp_tools_by_toolbox

/-- textbook_mcp_tools_by_toolbox reflected by its shape (examples: extend-out) -/
@[reflection] theorem textbook_mcp_tools_by_toolbox_reflected {Toolbox : Type} [Fintype Toolbox] (Tool : Toolbox → Type) [∀ b, Fintype (Tool b)] : (∑ b, Fintype.card (Tool b)) = (Fintype.card (Σ b, Tool b)) := Eq.symm (textbook_mcp_tools_by_toolbox Tool)
