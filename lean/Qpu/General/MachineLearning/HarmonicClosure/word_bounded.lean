
namespace Qpu.Harmonic

/-- A value a 64-bit word holds is below 2 ^ 64, by `Fin.is_lt`. -/
theorem word_bounded (x : Fin (2 ^ 64)) : x.val < 2 ^ 64 := Fin.is_lt x

end Qpu.Harmonic
