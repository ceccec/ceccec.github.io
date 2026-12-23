import Seal.Address
import Qpu.Claims.Extract
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.handle
import Qpu.General.Lattice.handleQubits
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
/-!
# The hexbit relocation plan

Where every Lean module of this tree goes once it is split by the hex that witnesses it: one folder a
nibble, as the programs' own folders are one folder a nibble. The handle is this tree's own address of
the module's textbook name, so the hex a module lands under is the hex that witnesses it, and nothing
here chooses a path. The width is `mint n`, the register's own geometry, never a typed width.

Nothing is moved. The plan is printed, read and checked, and only then does anything move: a relocation
is valid whole or not at all, since every intermediate state fails `lake build` and `lake run leanfiles`.
-/

open Qpu.Address

/-- The nibbles of a handle, derived from the register geometry rather than written down. -/
def handleDigits : Nat := mint n

/-- The textbook name a tracked file holds: `lean/Qpu/General/Hmac.lean` is `Qpu.General.Hmac`. -/
def moduleOf (file : String) : String :=
  let cs := file.toList.drop "lean/".length
  String.ofList ((cs.take (cs.length - ".lean".length)).map (fun c => if c = '/' then '.' else c))

/-- The handle of a module: this tree's own address of its name, cut to the handle. -/
def handleOfModule (m : String) : String := String.ofList ((uuid m).toList.take handleDigits)

/-- One folder a nibble, the layout the programs already use. -/
def hexPath (h : String) : String := "/".intercalate (h.toList.map (fun c => String.ofList [c]))
/-- The width is eight nibbles, as the programs' own folders are eight levels deep. The eight is what the
derivation comes to, never a typed width: `handleDigits` is `mint n` and `n` is this unit's own name read
as its length. -/
theorem handle_digits_is_eight : handleDigits = 8 := by decide
/-- The qubits one handle carries: each of its nibbles is a hexbit of `hexbit` qubits, so a handle is
`handleDigits * hexbit` of the register, and the UUIDs related to that handle spend from that capacity.
What the register leaves free is decided by `Qpu.Verify.Uuid.free_is_122` and is not restated here. -/
def handleQubits : Nat := handleDigits * hexbit

/-- A handle carries thirty-two qubits, which is what the derivation comes to. -/
theorem handle_qubits_is_thirty_two : handleQubits = 32 := by decide

/-- The format a file is in, as its own name states it: the characters after its last dot. The address
names the content and the extension names the format, so a module and its TeX table land side by side
under one handle, told apart by extension alone and never by a module name. -/
def extensionOf (file : String) : String :=
  String.ofList (file.toList.reverse.takeWhile (fun c => c ≠ '.')).reverse

/-- The extension is the format, read off the name itself. -/
theorem extension_names_the_format : extensionOf "lean/Qpu/General/Hmac.lean" = "lean" := by decide

/-- A handle lands at one folder a nibble. -/
theorem hex_path_splits : hexPath "0db35789" = "0/d/b/3/5/7/8/9" := by decide

/-- The textbook name is read off the path, with no prefix added and no suffix left. -/
theorem module_of_reads_the_path : moduleOf "lean/Qpu/General/Hmac.lean" = "Qpu.General.Hmac" := by decide

/-- The handle of a module is this tree's own address of its name, cut to the handle: the address
`Qpu.Address.uuid_x` decides, so the hex a module lands under is the hex that witnesses it. -/
theorem handle_of_module_cuts_the_address : handleOfModule "x" = "af63f54c" := by decide +kernel

/-- The hex home of one witnessing superposition: its own address, cut to a handle and laid out one folder
a nibble, so a superposition is reached by its hex exactly as every other product is. -/
def faceHome (k : Nat) : String := hexPath (handleOfModule (toString k))

/-- Every witnessing superposition, each at its own hex home. The count is `faces`, which
`textbook_cuboctahedron_faces` already decides and this file does not restate. -/
def faceHomes : List String := (List.range faces).map faceHome

/-- The gap is filled: one home per superposition, `faces` homes for `faces` superpositions, so none of
them is left without a hex home. -/
theorem every_superposition_has_a_home : faceHomes.length = faces := by decide

/-- No two superpositions share a home, so a hex home names one superposition and not a pair. -/
theorem superposition_homes_are_distinct : faceHomes.Nodup := by decide +kernel

/-- Print the plan: each tracked Lean file, its textbook name, the handle that witnesses it, and where
that handle puts it. -/
def main : IO UInt32 := do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "*.lean"] }
  let files := (listed.stdout.splitOn "\n").filter (fun f => f.startsWith "lean/")
  for file in files do
    let m := moduleOf file
    let h := handleOfModule m
    IO.println s!"{file}\t{m}\t{h}\tlean/{hexPath h}/{uuid m}.{extensionOf file}"
  IO.println s!"{files.length} module(s) planned at {handleDigits} nibbles a handle"
  return 0
