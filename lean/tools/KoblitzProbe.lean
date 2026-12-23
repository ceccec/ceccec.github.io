import Qpu.General.Koblitz.clmul
import Qpu.General.Koblitz.gfmul
import Qpu.General.Koblitz.pmod
import Qpu.General.Koblitz.poly
import Qpu.General.Koblitz.sqRun
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
/-- A probe, not part of the library: the states of the K-571 field check after every fifty squarings, as Lean computes them, for the chained steps of lean/Qpu/General/Koblitz.lean to state and the kernel to check. -/
def clmul (a b : Nat) : Nat :=
  (List.range (b.log2 + 1)).foldl (fun acc i => if b.testBit i then acc ^^^ (a <<< i) else acc) 0

def pmod (f x : Nat) : Nat :=
  (List.range (x.log2 + 1)).reverse.foldl (fun r i => if r.testBit i && f.log2 ≤ i then r ^^^ (f <<< (i - f.log2)) else r) x

def gfmul (f a b : Nat) : Nat := pmod f (clmul a b)

def poly (es : List Nat) : Nat := es.foldl (fun a e => a ||| (1 <<< e)) 0

def sqRun (f : Nat) : Nat → Nat → Nat
  | a, 0 => a
  | a, k + 1 => sqRun f (gfmul f a a) k

#eval
  let f := poly [571, 10, 5, 2, 0]
  (List.range 12).map fun i => String.mk (Nat.toDigits 16 (sqRun f 2 (50 * i)))

#eval
  let f := poly [571, 10, 5, 2, 0]
  String.mk (Nat.toDigits 16 (sqRun f 2 571))
