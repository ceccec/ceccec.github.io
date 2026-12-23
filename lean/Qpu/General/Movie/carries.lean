import Qpu.General.Lattice.faces


/-- What a call carries, whatever caller it is: the register's own faces. -/
def carries (_caller : Nat) : Nat := faces
