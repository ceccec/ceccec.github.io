
namespace Iso

/-- ISO 24165: a digital token identifier is nine characters, eight of the base number and one check character, as
    in `4H95J0R2X`. -/
theorem token_identifier : 8 + 1 = 9 ∧ "4H95J0R2X".length = 9 := by decide

end Iso
