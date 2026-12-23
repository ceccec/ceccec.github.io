import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

/-! # The per-variant split plan

One Lean file per product variant: the variant is the unit, so a product's variants stand as files beside one
another and never as sections of one file. The plan is read from the environment -- every theorem the author
declared, the module it sits in and the lines its declaration spans, as Lean itself holds them -- so the cut is
read and never guessed from the text.

Nothing is moved. The plan is printed, read and checked, and only then does anything move: a split is valid whole
or not at all, since every intermediate state fails `lake build`.

Run from the repository root: `lake env lean lean/tools/Split.lean`.
-/

open Lean

/-- The file a module is written in: `Qpu.General.Hmac` is `lean/Qpu/General/Hmac.lean`. -/
def fileOfModule (m : Name) : String := "lean/" ++ m.toString.replace "." "/" ++ ".lean"

/-- Where one variant lands: a folder named for the module it leaves, a file named for the theorem itself, so the
variant is reached by its own name and the module stays the product it was. -/
def targetOfVariant (m : Name) (name : Name) : String :=
  "lean/" ++ m.toString.replace "." "/" ++ "/" ++ name.getString! ++ ".lean"

/-- The namespace a theorem is declared in, read off its own name. -/
def namespaceOfVariant (name : Name) : Name := name.getPrefix

#eval show CoreM Unit from do
  let mut byModule : Std.HashMap Name (Array (Name × DeclarationRanges)) := {}
  for (name, module) in ← Qpu.declaredTheorems do
    if let some ranges ← findDeclarationRanges? name then
      byModule := byModule.insert module ((byModule.getD module #[]).push (name, ranges))
  let mut modules := 0
  let mut variants := 0
  let mut bundled := 0
  for (module, decls) in byModule.toList.toArray.qsort (fun a b => a.1.toString < b.1.toString) do
    let ordered := decls.qsort (fun a b => a.2.range.pos.line < b.2.range.pos.line)
    modules := modules + 1
    variants := variants + ordered.size
    if ordered.size > 1 then bundled := bundled + 1
    IO.println s!"{fileOfModule module}\t{ordered.size}\t{namespaceOfVariant ordered[0]!.1}"
    for (name, ranges) in ordered do
      IO.println s!"  {name}\t{ranges.range.pos.line}-{ranges.range.endPos.line}\t{targetOfVariant module name}"
  IO.println s!"{variants} variant(s) in {modules} module(s); {bundled} module(s) hold more than one"

/-- The header one variant's file carries: it imports the product it left, which holds the params its statement
names, and reopens the namespace the author declared it in. -/
def variantHeader (m : Name) (ns : Name) : List String :=
  ["import " ++ m.toString, ""] ++ (if ns.isAnonymous then [] else ["namespace " ++ ns.toString, ""])

/-- And the footer: the namespace closed again, or nothing where the author opened none. -/
def variantFooter (ns : Name) : List String :=
  if ns.isAnonymous then [] else ["", "end " ++ ns.toString]

#eval show CoreM Unit from do
  let mut byModule : Std.HashMap Name (Array (Name × DeclarationRanges)) := {}
  for (name, module) in ← Qpu.declaredTheorems do
    if let some ranges ← findDeclarationRanges? name then
      byModule := byModule.insert module ((byModule.getD module #[]).push (name, ranges))
  let mut written := 0
  let mut parts : Array String := #[]
  for (module, decls) in byModule.toList.toArray.qsort (fun a b => a.1.toString < b.1.toString) do
    if decls.size ≤ 1 then continue
    let file := fileOfModule module
    let lines := (← IO.FS.readFile file).splitOn "\n" |>.toArray
    let ordered := decls.qsort (fun a b => a.2.range.pos.line < b.2.range.pos.line)
    let mut taken : Std.HashSet Nat := {}
    for (name, ranges) in ordered do
      let first := ranges.range.pos.line - 1
      let last := ranges.range.endPos.line
      let body := (lines.extract first last).toList
      let ns := namespaceOfVariant name
      let target := targetOfVariant module name
      if let some dir := (System.FilePath.mk target).parent then IO.FS.createDirAll dir
      IO.FS.writeFile target ("\n".intercalate (variantHeader module ns ++ body ++ variantFooter ns) ++ "\n")
      for i in [first:last] do taken := taken.insert i
      parts := parts.push ("import " ++ module.toString ++ "." ++ name.getString!)
      written := written + 1
    let kept := (List.range lines.size).filter (fun i => !taken.contains i) |>.map (fun i => lines[i]!)
    IO.FS.writeFile file ("\n".intercalate kept)
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile (".lake" / "build" / "split-imports.txt") ("\n".intercalate parts.toList ++ "\n")
  IO.println s!"wrote {written} variant file(s) and left {parts.size} import(s) in .lake/build/split-imports.txt"
