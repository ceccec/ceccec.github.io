
namespace Supremacy

theorem willow_rcs : 300 < 10 ^ 25 * 31557600 :=
  lt_of_le_of_lt (by decide : 300 ≤ 13787000000 * 31557600) (by decide : 13787000000 * 31557600 < 10 ^ 25 * 31557600)

end Supremacy
