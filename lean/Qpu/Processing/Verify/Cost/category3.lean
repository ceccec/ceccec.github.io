
namespace Qpu.Verify.Cost

/-- NIST PQC category 3 ≈ AES-192. -/
def category3 : Nat := _root_.bits * _root_.hexbit + _root_.bits * _root_.coins

end Qpu.Verify.Cost
