
namespace Qpu.Verify.Cost

/-- Independent seams multiply the work, so their exponents add. -/
def chained (strength seams : Nat) : Nat := strength * seams


end Qpu.Verify.Cost
