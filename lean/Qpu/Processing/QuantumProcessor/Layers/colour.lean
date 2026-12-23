
namespace QuantumProcessor.Layers
open Qubit QuantumProcessor

/-- the colour of a site: the parity of its row plus its bit -/
def colour (x : Nat × Nat) : Nat := (x.1 + x.2) % 2


end QuantumProcessor.Layers
