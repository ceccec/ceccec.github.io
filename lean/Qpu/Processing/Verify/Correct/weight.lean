
namespace Qpu.Verify.Correct

/-- The weight of a 7-bit vector: how many positions it flips. -/
def weight (v : List Bool) : Nat := (v.filter id).length


end Qpu.Verify.Correct
