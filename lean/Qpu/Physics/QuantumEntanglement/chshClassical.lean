import Qpu.General.Sha3.b

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- a CHSH test with definite values: the four ±1 outcomes `a₀ a₁ b₀ b₁` -/
def chshClassical (a0 a1 b0 b1 : Bool) : Int :=
  let v := fun b : Bool => if b then (1 : Int) else -1
  v a0 * v b0 + v a0 * v b1 + v a1 * v b0 - v a1 * v b1



end QuantumEntanglement
end Qpu.Verify.Entangle
