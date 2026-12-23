import Qpu.Physics.Laureate.year

namespace Iso

/-- ISO 8601: a year of the Gregorian calendar is a leap year by the rule of four, one hundred and four hundred. -/
def leap (year : Nat) : Bool := year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)



end Iso
