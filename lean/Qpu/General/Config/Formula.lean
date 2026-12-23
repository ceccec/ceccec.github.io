import Qpu.General.Thousand.Formula

namespace Config

/-- A formula the connector solves for a variable: its name, the theorem that states it, and its parameters. -/
structure Formula where
  /-- the name the caller asks by -/
  name : String
  /-- the theorem that states the formula -/
  witness : Lean.Name
  /-- the parameters the caller gives -/
  params : List String


end Config
