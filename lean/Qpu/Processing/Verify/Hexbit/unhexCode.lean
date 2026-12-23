import Qpu.General.Octave.c

namespace Qpu.Verify.Hexbit

def unhexCode (c : Nat) : Nat :=
  if 48 ≤ c then
    if c < 58 then c - 48
    else if 97 ≤ c then
      if c < 103 then c - 87 else 256
    else 256
  else 256







end Qpu.Verify.Hexbit
