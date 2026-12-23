import Qpu.General.Textbook.textbook_euler_fermat

/-- textbook_euler_fermat reflected by its shape, equality (examples: clay-register) -/
@[reflection] theorem textbook_euler_fermat_reflected (p : Nat) [Fact p.Prime] (a : ZMod p) (ha : a ≠ 0) : (1) = (a ^ (p - 1)) := Eq.symm (textbook_euler_fermat p a ha)
