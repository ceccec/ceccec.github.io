
namespace Supremacy

theorem sycamore_rcs_within : 15 * 3600 ≤ 13787000000 * 31557600 :=
  le_of_lt (by decide : 15 * 3600 < 13787000000 * 31557600)

end Supremacy
