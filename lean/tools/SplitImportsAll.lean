import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l
import Qpu.General.Sha3.w

/-! # The cut's imports, derived once over the whole tree
A file imports what it spells and nothing else. The names every file declares are read once into one index, each
file's text is cut into identifier tokens, and the modules its tokens name become its imports -- so an import is
derived from the text rather than carried over from the module the declarations left. Tokens are whole identifiers,
never substrings: `powMod` inside `powModAux` is a different name, and reading it as the same one is what made lake
report a cycle. The root `Qpu.lean` is left alone; it imports the tree rather than spelling it.
-/

def identChar (c : Char) : Bool := c.isAlphanum || c == '_' || c == '\'' || c == '.'
def startsAny (l : String) (ps : List String) : Bool := ps.any (fun p => l.startsWith p)
def openers : List String := ["def ", "abbrev ", "noncomputable def ", "private def ", "partial def ", "unsafe def ", "instance ", "structure ", "inductive ", "theorem ", "lemma "]
def keywords : List String := ["def", "abbrev", "instance", "structure", "inductive", "theorem", "lemma"]

/-- The name a declaration line declares: the token after its keyword, cut at a colon or a bracket. -/
def declName (l : String) : String :=
  match ((l.splitOn " ").filter (· != "")).dropWhile (fun w => !keywords.contains w) with
  | _ :: n :: _ => let a := (n.splitOn ":").headD n; (a.splitOn "(").headD a
  | _ => ""

#eval show IO Unit from do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "--cached", "--others", "--exclude-standard"] }
  let files ← (((listed.stdout.splitOn "\n").filter (fun f => f.startsWith "lean/Qpu/" && f.endsWith ".lean")).filterM (fun (f : String) => System.FilePath.pathExists (System.FilePath.mk f)))
  let every ← (((listed.stdout.splitOn "\n").filter (fun f => f.startsWith "lean/" && f != "lean/Qpu.lean" && f.endsWith ".lean")).filterM (fun (f : String) => System.FilePath.pathExists (System.FilePath.mk f)))
  let moduleOf := fun (f : String) => (((f.dropEnd ".lean".length).toString.drop "lean/".length).toString).replace "/" "."
  let mut declOf : Std.HashMap String String := {}
  for f in files do
    for l in (← IO.FS.readFile f).splitOn "\n" do
      if startsAny l openers then
        let n := declName l
        if n != "" then declOf := declOf.insert n (moduleOf f)
  let mut rewritten := 0
  for f in every do
    let text ← IO.FS.readFile f
    let lines := text.splitOn "\n"
    let own := moduleOf f
    let body := ((lines.filter fun l => !l.startsWith "import ").reverse.dropWhile (fun l => l == "")).reverse
    let foreign := lines.filter fun l => l.startsWith "import " && !l.startsWith "import Qpu"
    let mut inDoc := false
    let mut code : List String := []
    for l in body do
      if l.startsWith "/--" || l.startsWith "/-!" then
        inDoc := !(l.endsWith "-/")
      else if inDoc then
        if l.endsWith "-/" then inDoc := false
      else code := code ++ [l]
    let mut need : Std.HashSet String := {}
    for t in ("\n".intercalate code).split (fun c => !identChar c) do
      match declOf.get? t.toString with
      | some m => if m != own then need := need.insert m
      | none => pure ()
    let imports := foreign ++ ((need.toList.toArray.qsort (fun a b => a < b)).toList.map fun m => "import " ++ m)
    let whole := "\n".intercalate (imports ++ body) ++ "\n"
    if whole != text then
      IO.FS.writeFile f whole
      rewritten := rewritten + 1
  IO.println s!"{rewritten} file(s) re-imported from {declOf.size} declaration(s)"
  let roots := ["Qpu.Claims.Extract", "Qpu.General.ThousandMain"]
  let all := (files.map moduleOf).filter (fun m => !roots.contains m)
  IO.FS.writeFile "lean/Qpu.lean" ("\n".intercalate (((all.toArray.qsort (fun a b => a < b)).toList).map fun m => "import " ++ m) ++ "\n")
  IO.println s!"root imports {all.length} module(s)"
