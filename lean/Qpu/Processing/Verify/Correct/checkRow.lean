
namespace Qpu.Verify.Correct

/-- One parity-check row against an error vector, in Z₂. -/
def checkRow (row err : List Bool) : Bool :=
  (row.zip err).foldl (fun a (r, e) => a ^^ (r && e)) false


end Qpu.Verify.Correct
