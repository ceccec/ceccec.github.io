import Qpu.Physics.HilbertSpace.GI

namespace HilbertSpace
namespace GI

/-- the squared modulus: a measurement weight -/
def normSq (a : GI) : Int := a.re * a.re + a.im * a.im


end GI
end HilbertSpace
