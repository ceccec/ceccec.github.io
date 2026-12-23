import Qpu.General.Nist.cnsa2RequiresDisclosure

namespace Nist

theorem cnsa2_disclosure_required_on_spec_hazards :
    cnsa2RequiresDisclosure cnsa2SpecHazards.length 0 0 = true := by decide +kernel

end Nist
