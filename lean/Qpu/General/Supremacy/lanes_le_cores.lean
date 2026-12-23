
namespace Supremacy

theorem lanes_le_cores {cores : Nat} (share : Nat) (h : 1 ≤ cores) : max 1 (min cores share) ≤ cores :=
  max_le h (min_le_left cores share)

end Supremacy
