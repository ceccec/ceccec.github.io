
namespace QuantumProcessor.Layers
open Qubit QuantumProcessor

/-- the layer of a coupler: 0 or 1 along a row by the lower bit's parity, 2 or 3 between rows by the lower row's parity -/
def layer (e : (Nat × Nat) × (Nat × Nat)) : Nat :=
  if e.1.1 == e.2.1 then (min e.1.2 e.2.2) % 2 else 2 + (min e.1.1 e.2.1) % 2


end QuantumProcessor.Layers
