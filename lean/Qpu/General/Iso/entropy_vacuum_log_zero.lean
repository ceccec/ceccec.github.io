
namespace Iso

/-- ISO 80000-5:2019: the vacuum state `W = 1` carries zero logarithmic entropy (`Nat.log 2 1 = 0`). Proved via
`Nat.log_one_right`. -/
theorem entropy_vacuum_log_zero : Nat.log 2 1 = 0 :=
  Nat.log_one_right 2

end Iso
