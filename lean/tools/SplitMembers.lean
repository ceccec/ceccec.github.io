import Lean
import Qpu.Claims.Extract
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.Scope.folded
import Qpu.General.Sha3.l

/-! # A member belongs with its type
A declaration named `Mat.apply` is a member of `Mat`, not a product of its own: cut to a file of its own it becomes
the two-level module `...Mat.apply`, which Lean reads as an escaped name and lake cannot place. Each such file folds
back into the file its type holds, exactly as an anonymous instance does, and only then is it removed.
-/

#eval show IO Unit from do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "--others", "--exclude-standard"] }
  let files := (listed.stdout.splitOn "\n").filter fun f => f.startsWith "lean/Qpu" && f.endsWith ".lean"
  let mut folded := 0
  let mut orphan := 0
  for f in files do
    let stem := ((System.FilePath.mk f).fileStem).getD ""
    if (stem.splitOn ".").length ≤ 1 then continue
    let dir := (((System.FilePath.mk f).parent).map (·.toString)).getD ""
    let owner := dir ++ "/" ++ ((stem.splitOn ".").headD stem) ++ ".lean"
    if !(← System.FilePath.pathExists owner) then
      orphan := orphan + 1
      continue
    let lines := (← IO.FS.readFile f).splitOn "\n"
    let body := lines.filter fun l => !(l.startsWith "import " || l.startsWith "namespace " || l.startsWith "end " || l.startsWith "open ")
    let imports := lines.filter fun l => l.startsWith "import "
    let heldLines := (← IO.FS.readFile owner).splitOn "\n"
    let ends := heldLines.filter (·.startsWith "end ")
    let main := heldLines.filter (fun l => !l.startsWith "end ")
    let fresh := imports.filter fun l => !heldLines.contains l
    IO.FS.writeFile owner ("\n".intercalate (fresh ++ main ++ body ++ ends) ++ "\n")
    IO.FS.removeFile f
    folded := folded + 1
