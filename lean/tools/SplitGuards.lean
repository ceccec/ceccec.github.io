import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.Information.Qubit.held
import Qpu.Physics.HilbertSpace.i

/-! # The split's axiom maps
An axiom map belongs with the theorem it maps: once a variant leaves its product, the `#print axioms` guard the
author wrote for it has to leave too, or it names a constant the module no longer holds. The guard is moved and
never dropped -- the map is the meaning layer, and a witness lost to a rewrite is the violation, not the rewrite.
-/

#eval show IO Unit from do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "*.lean"] }
  let files := (listed.stdout.splitOn "\n").filter (fun f => f.startsWith "lean/")
  let mut moved := 0
  for file in files do
    let lines := (← IO.FS.readFile file).splitOn "\n" |>.toArray
    let dir := (file.dropEnd ".lean".length).toString
    let mut drop : Std.HashSet Nat := {}
    for i in [0:lines.size] do
      let line := lines[i]!
      let marker := "#guard_msgs in #print axioms "
      if !line.startsWith marker then continue
      let full := ((line.drop marker.length).trimAscii).toString
      let last := (full.splitOn ".").getLast!
      let target := dir ++ "/" ++ last ++ ".lean"
      if !(← System.FilePath.pathExists target) then continue
      let doc := if i > 0 then lines[i-1]! else ""
      let held ← IO.FS.readFile target
      IO.FS.writeFile target (held ++ (if doc.startsWith "/--" then doc ++ "\n" else "") ++ line ++ "\n")
      if doc.startsWith "/--" then drop := drop.insert (i-1)
      drop := drop.insert i
      moved := moved + 1
    if drop.isEmpty then continue
    let kept := (List.range lines.size).filter (fun i => !drop.contains i) |>.map (fun i => lines[i]!)
    IO.FS.writeFile file ("\n".intercalate kept)
  IO.println s!"moved {moved} axiom map(s) to their variant file(s)"
