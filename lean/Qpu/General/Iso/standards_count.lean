
namespace Iso

/-- The register names forty standards, thirty-nine of them with a witness: the third-party certification of ISO/IEC 17065 has none, the
certification body's verdict and outside the tree's judgment. -/
theorem standards_count :
    standards.length = 40 ∧ (standards.filter (·.witness.isSome)).length = 39 := by decide

end Iso
