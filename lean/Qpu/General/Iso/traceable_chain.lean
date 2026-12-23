import Qpu.Physics.HilbertSpace.i

namespace Iso

theorem traceable_chain {ι : Type*} (s : Finset ι) (variance : ι → ℚ) (h : ∀ i ∈ s, 0 ≤ variance i) {i : ι} (hi : i ∈ s) :
    variance i ≤ ∑ j ∈ s, variance j := Finset.single_le_sum h hi

end Iso
