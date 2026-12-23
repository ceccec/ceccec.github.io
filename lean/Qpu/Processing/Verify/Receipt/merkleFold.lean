import Qpu.Processing.Verify.Receipt.foldStep

namespace Qpu.Verify.Receipt

/-- Fold a leaf list into a root digest. -/
def merkleFold (items : List Nat) : Nat := items.foldl foldStep 0




end Qpu.Verify.Receipt
