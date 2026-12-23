import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.Octave.c
import Qpu.Processing.QuantumProcessor.Layers.edges

namespace Qpu.CausalInference

structure Scm extends Dag where
  mech : Nat → List Nat → Nat → Nat





/-- Natural direct effect: change `x` from 0 to 1 while holding the mediator at `M(x := 0)`. -/
def Scm.directEffect (m : Scm) (u : Nat → Nat) (x med y : Nat) : Int :=
  (((m.doOp x 1).doOp med ((m.doOp x 0).value u med)).value u y : Int) -
    ((m.doOp x 0).doOp med ((m.doOp x 0).value u med)).value u y






/-- The intervention `do(x := c)`: cut every edge into `x` and fix its mechanism to `c`. -/
def Scm.doOp (m : Scm) (x c : Nat) : Scm :=
  { vars := m.vars
    edges := m.edges.filter (fun e => !(e.2 == x))
    mech := fun v ps noise => if v = x then c else m.mech v ps noise }
















/-- A variable is exogenous (randomised) when it has no parents and simply reports its noise. -/
def Scm.exogenous (m : Scm) (x : Nat) : Prop :=
  m.parents x = [] ∧ ∀ noise, m.mech x [] noise = noise








/-- Natural indirect effect: keep `x := 1` and move the mediator from `M(x := 0)` to `M(x := 1)`. -/
def Scm.indirectEffect (m : Scm) (u : Nat → Nat) (x med y : Nat) : Int :=
  (((m.doOp x 1).doOp med ((m.doOp x 1).value u med)).value u y : Int) -
    ((m.doOp x 1).doOp med ((m.doOp x 0).value u med)).value u y







/-- Total effect of `x` on `y` for noise `u`: `Y(do x := 1) − Y(do x := 0)`. -/
def Scm.totalEffect (m : Scm) (u : Nat → Nat) (x y : Nat) : Int :=
  ((m.doOp x 1).value u y : Int) - (m.doOp x 0).value u y






/-- The value of variable `v` under noise `u`. -/
def Scm.value (m : Scm) (u : Nat → Nat) (v : Nat) : Nat := m.valueF u (v + 1) v








/-- Values by fuel recursion: with fuel `f`, variables below `f` are computed exactly. -/
def Scm.valueF (m : Scm) (u : Nat → Nat) : Nat → Nat → Nat
  | 0, _ => 0
  | fuel + 1, v => m.mech v ((m.parents v).map (fun p => m.valueF u fuel p)) (u v)



end Qpu.CausalInference
