import Qpu.Physics.HilbertSpace.GI

namespace HilbertSpace.GI

/-- the real and imaginary parts of a sum, a product and the literals 0 and 1 -/
theorem add_re (x y : GI) : (x + y).re = x.re + y.re := rfl

end HilbertSpace.GI
