import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.g
import Qpu.Processing.QuantumProcessor.Layers.edges

namespace Qpu.CausalInference

/-- A directed graph on the variables `0 … vars − 1`, given by its edge list. -/
structure Dag where
  vars : Nat
  edges : List (Nat × Nat)





def Dag.backdoorPath (g : Dag) (x : Nat) : List Nat → Prop
  | [] => False
  | w :: rest => w ∈ g.parents x ∧ g.path (w :: rest) = true






/-- Direct effects of `v`. -/
def Dag.children (g : Dag) (v : Nat) : List Nat :=
  (g.edges.filter (fun e => e.1 == v)).map (·.2)






/-- The variable index is a causal ordering: every edge goes up, and stays inside the model. -/
def Dag.ordered (g : Dag) : Bool :=
  g.edges.all (fun e => decide (e.1 < e.2) && decide (e.2 < g.vars))






/-- Direct causes of `v`. -/
def Dag.parents (g : Dag) (v : Nat) : List Nat :=
  (g.edges.filter (fun e => e.2 == v)).map (·.1)






/-- A directed path, as a list of consecutive vertices joined by edges. -/
def Dag.path (g : Dag) : List Nat → Bool
  | [] => true
  | [_] => true
  | a :: b :: rest => decide ((a, b) ∈ g.edges) && g.path (b :: rest)













end Qpu.CausalInference
