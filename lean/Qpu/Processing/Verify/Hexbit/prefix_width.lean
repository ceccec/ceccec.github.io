
namespace Qpu.Verify.Hexbit

/-- Control: the prefix really is 8 hexits — 32 bits — wide. -/
theorem prefix_width : (0x12345678 : Nat) < 2 ^ (8 * 4) := by decide

end Qpu.Verify.Hexbit
