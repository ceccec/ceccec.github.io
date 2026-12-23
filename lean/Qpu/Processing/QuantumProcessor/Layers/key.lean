
namespace QuantumProcessor.Layers
open Qubit QuantumProcessor

/-- a site's key, ordering the sites so each coupler is counted once -/
def key (x : Nat × Nat) : Nat := x.1 * 64 + x.2


end QuantumProcessor.Layers
