import Qpu.General.Nist.cnsa2RequiresCoordinatedDisclosure
import Qpu.General.Nist.cnsa2RequiresDisclosure

namespace Nist

theorem cnsa2_coordinated_disclosure_separates_spec_hazards :
    cnsa2RequiresDisclosure cnsa2SpecHazards.length 0 0 = true ∧
    cnsa2RequiresCoordinatedDisclosure 0 0 = false ∧
    cnsa2RequiresCoordinatedDisclosure 1 0 = true ∧
    cnsa2RequiresCoordinatedDisclosure 0 1 = true := by decide +kernel

end Nist
