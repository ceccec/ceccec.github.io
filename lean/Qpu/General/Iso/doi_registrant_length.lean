
namespace Iso

/-- ISO 26324:2025: every Zenodo DOI under registrant prefix `10.5281/` has length `8 + s.length`. Proved via
`String.length_append`. -/
theorem doi_registrant_length (s : String) : ("10.5281/" ++ s).length = 8 + s.length := by
  rw [String.length_append]
  rfl

end Iso
