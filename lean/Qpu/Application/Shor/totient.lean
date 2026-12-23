import Qpu.Application.Shor.totientAux
import Qpu.General.Lattice.n


def totient (n : Nat) : Nat := totientAux n n 0
