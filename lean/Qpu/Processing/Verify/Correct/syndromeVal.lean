
namespace Qpu.Verify.Correct

/-- Binary value of the syndrome, most significant check first. -/
def syndromeVal (s : List Bool) : Nat :=
  (if s.getD 0 false then 4 else 0) +
  (if s.getD 1 false then 2 else 0) +
  (if s.getD 2 false then 1 else 0)


end Qpu.Verify.Correct
