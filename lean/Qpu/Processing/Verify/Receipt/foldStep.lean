
namespace Qpu.Verify.Receipt

/-- Order-dependent fold used for Merkle sealing: fold(a, b) = 256a + b. -/
def foldStep (acc item : Nat) : Nat := 256 * acc + item


end Qpu.Verify.Receipt
