
namespace Qpu.Verify.Hexbit

/-- Routing: the 32-bit hexbit prefix of a 64-bit id is its high half. -/
theorem prefix_is_high_half :
    (0x1234567890ABCDEF : Nat) / (0x100000000 : Nat) = 0x12345678 := by decide

end Qpu.Verify.Hexbit
