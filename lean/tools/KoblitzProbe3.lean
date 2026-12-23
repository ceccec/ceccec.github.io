import Qpu.General.Koblitz.clmul
import Qpu.General.Koblitz.gfmul
import Qpu.General.Koblitz.pmod
import Qpu.General.Koblitz.poly
import Qpu.General.Koblitz.sqRun
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
/-- A probe, not part of the library: the states of the K-233, K-283 and K-409 field checks after every fifty squarings and at the end, as Lean computes them, for the chained steps of lean/Qpu/General/Koblitz.lean to state and the kernel to check. -/
def clmul (a b : Nat) : Nat :=
  (List.range (b.log2 + 1)).foldl (fun acc i => if b.testBit i then acc ^^^ (a <<< i) else acc) 0

def pmod (f x : Nat) : Nat :=
  (List.range (x.log2 + 1)).reverse.foldl (fun r i => if r.testBit i && f.log2 ≤ i then r ^^^ (f <<< (i - f.log2)) else r) x

def gfmul (f a b : Nat) : Nat := pmod f (clmul a b)

def poly (es : List Nat) : Nat := es.foldl (fun a e => a ||| (1 <<< e)) 0

def sqRun (f : Nat) : Nat → Nat → Nat
  | a, 0 => a
  | a, k + 1 => sqRun f (gfmul f a a) k

def states (es : List Nat) (m : Nat) : List String :=
  let f := poly es
  (List.range (m / 50 + 1)).map (fun i => String.ofList (Nat.toDigits 16 (sqRun f 2 (50 * i)))) ++ [String.ofList (Nat.toDigits 16 (sqRun f 2 m))]

#eval states [233, 74, 0] 233
#eval states [283, 12, 7, 5, 0] 283
#eval states [409, 87, 0] 409
