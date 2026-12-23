
namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- a constant function: all zeros or all ones -/
def constant (f : Nat) : Bool := f == 0 || f == 15

end QuantumAlgorithm
