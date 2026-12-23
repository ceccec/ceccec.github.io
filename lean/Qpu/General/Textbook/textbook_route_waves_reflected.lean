import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_route_waves

/-- textbook_route_waves reflected by its shape (examples: leads-session-route) -/
@[reflection] theorem textbook_route_waves_reflected (a b : Nat) (σ : Nat) : σ - (a + b) ≤ σ - (max a b) := Nat.sub_le_sub_left (textbook_route_waves a b) σ
