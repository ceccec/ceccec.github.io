import Qpu.General.Iso.standards
import Qpu.General.Lattice.energy
import Qpu.General.Lattice.health
import Qpu.General.Lattice.quantum

namespace Nist

/-- All 27 official research topics published at https://www.nist.gov/topics. -/
def topics : List String :=
  [ "advanced-communications"
  , "biotechnology"
  , "buildings-and-construction"
  , "chemistry"
  , "cybersecurity-and-privacy"
  , "electronics"
  , "energy"
  , "environment"
  , "fire"
  , "forensic-science"
  , "health"
  , "information-technology"
  , "infrastructure"
  , "manufacturing"
  , "materials"
  , "mathematics-and-statistics"
  , "metrology"
  , "nanotechnology"
  , "neutron-research"
  , "performance-excellence"
  , "physics"
  , "public-safety"
  , "quantum-information-science"
  , "resilience"
  , "standards"
  , "super-intelligence"
  , "transportation" ]


end Nist
