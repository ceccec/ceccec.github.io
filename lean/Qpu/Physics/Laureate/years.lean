import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_1918
import Qpu.Physics.Laureate.year_1945
import Qpu.Physics.Laureate.year_1973
import Qpu.Physics.Laureate.year_1985
import Qpu.Physics.Laureate.year_2022
import Qpu.Physics.Laureate.year_2025

namespace Laureate

/-- the years of the pinned records, read from their `"awardYear"` slices -/
def years : List Nat :=
  [year year_1918, year year_1945, year year_1973, year year_1985, year year_2022, year year_2025]

end Laureate
