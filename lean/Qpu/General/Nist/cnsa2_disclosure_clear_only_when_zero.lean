import Qpu.General.Nist.cnsa2RequiresDisclosure

namespace Nist

theorem cnsa2_disclosure_clear_only_when_zero :
    cnsa2RequiresDisclosure 0 0 0 = false := by decide +kernel

end Nist
