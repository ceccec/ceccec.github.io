import Qpu.General.Octave.c
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.rows
import Qpu.Processing.QuantumProcessor.width

namespace QuantumProcessor
open Qubit

/-- the sites at width `w`: (row, bit) for every qubit -/
def sites (w : Nat) : List (Nat × Nat) :=
  (List.range (rows w).length).flatMap fun r => (List.range (width w r)).map fun c => (r, c)


end QuantumProcessor
