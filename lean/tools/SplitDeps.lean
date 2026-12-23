import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.Sha3.l

/-! # The split's own dependencies
A variant whose proof reaches a sibling needs that sibling, not only the params of the product they both left.
The kernel names those siblings exactly, but reading it needs an environment the split itself has broken, so the
siblings are read from the proof's own text: the names its body spells, among the names its own directory holds.
That over-reads where one name contains another, and an import too many is a module built, never a proof changed.
Only import lines are added; no declaration is moved or re-cut.
-/

#eval show IO Unit from do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "--others", "--exclude-standard"] }
  let files := (listed.stdout.splitOn "\n").filter (fun f => f.startsWith "lean/" && f.endsWith ".lean")
  let mut group : Std.HashMap String (Array String) := {}
  for file in files do
    let dir := ((System.FilePath.mk file).parent.map (·.toString)).getD ""
    group := group.insert dir ((group.getD dir #[]).push file)
  let mut added := 0
  for (dir, members) in group.toList do
    let prefix_ := ((dir.drop "lean/".length).toString).replace "/" "."
    let names := members.filterMap (fun m => (System.FilePath.mk m).fileStem)
    for m in members do
      let own := ((System.FilePath.mk m).fileStem).getD ""
      let text ← IO.FS.readFile m
      let lines := text.splitOn "\n"
      let body := "\n".intercalate (lines.dropWhile (fun l => !l.startsWith "theorem "))
      let deps := names.filter (fun n => n != own && (body.splitOn n).length > 1)
      if deps.isEmpty then continue
      let adds := deps.toList.map (fun n => "import " ++ prefix_ ++ "." ++ n)
      IO.FS.writeFile m ("\n".intercalate adds ++ "\n" ++ text)
      added := added + 1
  IO.println s!"added sibling import(s) to {added} variant file(s)"
