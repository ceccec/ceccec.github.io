import Qpu.General.Lattice.n
import Qpu.General.Sha3.b

namespace HilbertSpace
namespace GI

/-- a Gaussian integer `re + im·i` -/
structure GI where
  re : Int
  im : Int
deriving DecidableEq, Repr

instance (n : Nat) : OfNat GI n := ⟨⟨n, 0⟩⟩
instance : Add GI := ⟨fun a b => ⟨a.re + b.re, a.im + b.im⟩⟩
instance : Neg GI := ⟨fun a => ⟨-a.re, -a.im⟩⟩
instance : Mul GI := ⟨fun a b => ⟨a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re⟩⟩

end GI
end HilbertSpace
