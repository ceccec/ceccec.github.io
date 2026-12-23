import Lean
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Sha2
import Qpu.General.Sha3.l
import Qpu.Information.Qubit.held

/-! # Install the split's imports
Every variant the split wrote is a module of its own, so the root imports it: the list the split left is merged
with the root's own imports, deduplicated and ordered, and nothing else in the file is touched. The imports go
first because Lean takes them first.
-/

def rootFile : System.FilePath := "lean" / "Qpu.lean"
def importsFile : System.FilePath := ".lake" / "build" / "split-imports.txt"

#eval show IO Unit from do
  let root := (← IO.FS.readFile rootFile).splitOn "\n"
  let held := root.filter (·.startsWith "import ")
  let add := ((← IO.FS.readFile importsFile).splitOn "\n").filter (·.startsWith "import ")
  let merged := (held ++ add).eraseDups.toArray.qsort (· < ·)
  let rest := root.filter (fun l => !l.startsWith "import ")
  IO.FS.writeFile rootFile ("\n".intercalate (merged.toList ++ rest) ++ "\n")
  IO.println s!"{merged.size} import(s) installed in {rootFile}"
