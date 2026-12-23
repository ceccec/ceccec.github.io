import Qpu.General.Octave.c

namespace Qpu.Federated

/-- Clip an integer into `[-c, c]`. -/
def clipZ (c : Nat) (x : Int) : Int :=
  if x < -(c : Int) then -(c : Int) else if (c : Int) < x then c else x






end Qpu.Federated
