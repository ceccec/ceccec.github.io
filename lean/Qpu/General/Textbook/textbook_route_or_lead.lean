import Qpu.General.Sha3.b

/-- every prompt is routed or is a lead, no third case: a Boolean is true or false. From Mathlib's `Bool.dichotomy` (examples: match-route) -/
theorem textbook_route_or_lead (b : Bool) : b = true ∨ b = false := (Bool.dichotomy b).symm
