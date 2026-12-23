
namespace Sha3

/-- The bits appended for SHAKE: `1111`, two more than SHA-3 appends (§6.2). -/
def shakeDomain : List Nat := List.replicate _root_.hexbit _root_.seed


end Sha3
