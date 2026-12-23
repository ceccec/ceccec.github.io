
namespace Qpu.Federated

/-- The Byzantine test: a value is suspicious when it leaves the honest range `[lo, hi]`. -/
def outside (lo hi x : Int) : Bool := decide (x < lo) || decide (hi < x)






end Qpu.Federated
