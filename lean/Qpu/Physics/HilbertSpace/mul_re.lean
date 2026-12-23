import Qpu.Physics.HilbertSpace.GI

namespace HilbertSpace.GI

theorem mul_re (x y : GI) : (x * y).re = x.re * y.re - x.im * y.im := rfl

end HilbertSpace.GI
