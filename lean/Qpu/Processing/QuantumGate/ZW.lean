import Qpu.General.Lattice.n
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- an element `a₀ + a₁ω + a₂ω² + a₃ω³` of ℤ[ω], ω⁴ = −1 -/
structure ZW where
  a0 : Int
  a1 : Int
  a2 : Int
  a3 : Int
deriving DecidableEq, Repr

instance (n : Nat) : OfNat ZW n := ⟨⟨n, 0, 0, 0⟩⟩
instance : Add ZW := ⟨fun x y => ⟨x.a0 + y.a0, x.a1 + y.a1, x.a2 + y.a2, x.a3 + y.a3⟩⟩
instance : Neg ZW := ⟨fun x => ⟨-x.a0, -x.a1, -x.a2, -x.a3⟩⟩
/-- the product, reduced by ω⁴ = −1 -/
instance : Mul ZW := ⟨fun x y =>
  ⟨x.a0 * y.a0 - x.a1 * y.a3 - x.a2 * y.a2 - x.a3 * y.a1,
   x.a0 * y.a1 + x.a1 * y.a0 - x.a2 * y.a3 - x.a3 * y.a2,
   x.a0 * y.a2 + x.a1 * y.a1 + x.a2 * y.a0 - x.a3 * y.a3,
   x.a0 * y.a3 + x.a1 * y.a2 + x.a2 * y.a1 + x.a3 * y.a0⟩⟩

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
