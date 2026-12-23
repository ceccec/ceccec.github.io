import Qpu.Physics.HilbertSpace.i

namespace Iso

theorem declared_only_whole {ι : Type*} (s : Finset ι) (verdict : ι → Bool) : s.inf verdict = ⊤ ↔ ∀ i ∈ s, verdict i = ⊤ :=
  Finset.inf_eq_top_iff verdict s

end Iso
