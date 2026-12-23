
namespace Qpu.Harmonic

/-- The 6 × 7 frame and the 7 × 6 frame hold the same count of cells, by `Nat.mul_comm`. -/
theorem merkaba_frames_agree : 6 * 7 = 7 * 6 := Nat.mul_comm 6 7

end Qpu.Harmonic
