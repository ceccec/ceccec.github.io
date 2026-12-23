import Qpu.General.Textbook.textbook_euler_totient

/-- textbook_euler_totient reflected by its shape, equality (examples: clay-register) -/
@[reflection] theorem textbook_euler_totient_reflected (p : Nat) (hp : p.Prime) (h2 : p ≠ 2) : (p - 1) = (Nat.totient (2 * p)) := Eq.symm (textbook_euler_totient p hp h2)
