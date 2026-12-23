import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.CausalInference.blocks
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.held
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.swap

/-! # The params are products too
A `def` that a product's variants share is a product of its own: it has a name, a meaning in its docstring and a use.
While it sits in the module the variants left, that module cannot go and no variant beside it is independent. Each is
cut to its own file, every variant's import of the module is replaced by the params it actually spells, and only then
is the emptied module removed. Nothing is dropped: a param no variant spells still becomes its own file, so no witness
leaves with the module. The params a file spells are read from its text, as the kernel cannot be asked mid-cut.
-/

def startsAny (l : String) (ps : List String) : Bool := ps.any (fun p => l.startsWith p)

def openers : List String := ["def ", "abbrev ", "noncomputable def ", "private def ", "partial def ", "unsafe def ", "instance ", "structure ", "inductive "]
def stoppers : List String := ["/--", "/-!", "theorem ", "lemma ", "end ", "namespace ", "import ", "open ", "#", "@[", "example ", "set_option "]
def keywords : List String := ["def", "abbrev", "instance", "structure", "inductive"]

/-- The name a declaration line declares: the token after its keyword, cut at a colon or a bracket. -/
def declName (l : String) : String :=
  match ((l.splitOn " ").filter (· != "")).dropWhile (fun w => !keywords.contains w) with
  | _ :: n :: _ => let a := (n.splitOn ":").headD n; (a.splitOn "(").headD a
  | _ => ""

#eval show IO Unit from do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "--others", "--exclude-standard"] }
  let variants := (listed.stdout.splitOn "\n").filter fun f => f.startsWith "lean/" && f.endsWith ".lean"
  let mut dirs : Std.HashSet String := {}
  for v in variants do dirs := dirs.insert ((((System.FilePath.mk v).parent).map (·.toString)).getD "")
  let mut cut := 0
  let mut emptied := 0
  let mut removed : Array String := #[]
  let mut added : Array String := #[]
  let mut held : Array String := #[]
  for dir in dirs.toList do
    let source := dir ++ ".lean"
    if !(← System.FilePath.pathExists source) then continue
    let lines := ((← IO.FS.readFile source).splitOn "\n").toArray
    let header := lines.filter fun l => startsAny l ["import ", "namespace ", "open ", "set_option "]
    let footer := lines.filter fun l => l.startsWith "end "
    let dotted := (((dir.drop "lean/".length)).toString).replace "/" "."
    let mut blocks : Array (String × String) := #[]
    let mut spans : Array (Nat × Nat) := #[]
    let mut i := 0
    while i < lines.size do
      if startsAny lines[i]! openers then
        let name := declName lines[i]!
        let doc := if i > 0 && lines[i-1]!.startsWith "/--" then lines[i-1]! ++ "\n" else ""
        let mut j := i + 1
        while j < lines.size && !startsAny lines[j]! stoppers && !startsAny lines[j]! openers do j := j + 1
        let body := "\n".intercalate ((lines.extract i j).toList)
        if name != "" then blocks := blocks.push (name, doc ++ body)
        if name != "" then spans := spans.push (if doc == "" then i else i - 1, j)
        if name == "" then
          let mut best : Option (Nat × Nat) := none
          for (b, k) in blocks.zipIdx do
            if (body.splitOn b.1).length > 1 then
              match best with
              | some (len, _) => if b.1.length > len then best := some (b.1.length, k)
              | none => best := some (b.1.length, k)
          match best with
          | some (_, k) =>
            blocks := blocks.set! k (blocks[k]!.1, blocks[k]!.2 ++ "\n" ++ doc ++ body)
            spans := spans.push (if doc == "" then i else i - 1, j)
          | none => pure ()
        i := j
      else i := i + 1
    let names := blocks.map (·.1)
    for (name, text) in blocks do
      let deps := names.filter fun n => n != name && ((text.splitOn n).length > 1)
      let imports := header.filter (fun l => l.startsWith "import ") ++ deps.map (fun n => "import " ++ dotted ++ "." ++ n)
      let nss := header.filter fun l => startsAny l ["namespace ", "open ", "set_option "]
      let whole := "\n".intercalate (imports.toList ++ [""] ++ nss.toList ++ [""] ++ [text] ++ [""] ++ footer.toList) ++ "\n"
      IO.FS.writeFile (dir ++ "/" ++ name ++ ".lean") whole
      cut := cut + 1
    for v in variants.filter (fun v => v.startsWith (dir ++ "/")) do
      let text ← IO.FS.readFile v
      let spelled := names.filter fun n => (text.splitOn n).length > 1
      let swap := "\n".intercalate (spelled.toList.map fun n => "import " ++ dotted ++ "." ++ n)
      IO.FS.writeFile v (text.replace ("import " ++ dotted ++ "\n") (if swap == "" then "" else swap ++ "\n"))
    let mut keep : Array String := #[]
    for k in [0:lines.size] do
      if spans.any (fun s => s.1 ≤ k && k < s.2) then continue
      keep := keep.push lines[k]!
    let leftover := keep.filter fun l =>
      startsAny l ["def ", "abbrev ", "instance ", "structure ", "inductive ", "theorem ", "lemma ", "@[", "noncomputable ", "private ", "partial ", "unsafe "]
    if leftover.isEmpty then
      IO.FS.removeFile source
      removed := removed.push ("import " ++ dotted)
      for (name, _) in blocks do added := added.push ("import " ++ dotted ++ "." ++ name)
      emptied := emptied + 1
    else
      held := held.push s!"{source}: {leftover.size} line(s) the cut did not account for"
  let root ← IO.FS.readFile "lean/Qpu.lean"
  let kept := (root.splitOn "\n").filter fun l => !removed.contains l
  IO.FS.writeFile "lean/Qpu.lean" ("\n".intercalate (kept ++ added.toList) ++ "\n")
  for h in held do IO.println s!"held: {h}"
  IO.println s!"{cut} param(s) cut, {emptied} module(s) removed, {added.size} import(s) installed, {held.size} held"
