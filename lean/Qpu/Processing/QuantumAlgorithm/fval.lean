
namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the value of the two-bit function with truth table `f` (bit `x` of `f`) -/
def fval (f x : Nat) : Bool := (f / 2 ^ x) % 2 == 1

end QuantumAlgorithm
