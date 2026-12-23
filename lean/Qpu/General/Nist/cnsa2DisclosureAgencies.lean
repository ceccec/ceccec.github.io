
namespace Nist

/-- The eighteen official coordinated vulnerability disclosure agencies and their statutory SLA hours. -/
def cnsa2DisclosureAgencies : List (String × Nat) :=
  [ ("nist-cvd", 24)
  , ("nist-cmvp", 24)
  , ("nist-nvd-cve", 72)
  , ("cisa-vdp", 72)
  , ("cert-cc", 72)
  , ("nsa-csa", 24)
  , ("enisa-euvd", 24)
  , ("cert-eu", 24)
  , ("eu-dora", 24)
  , ("uk-ncsc", 72)
  , ("de-bsi", 24)
  , ("fr-anssi", 24)
  , ("jp-jpcert", 72)
  , ("au-acsc", 12)
  , ("sg-singcert", 24)
  , ("ca-cybercentre", 72)
  , ("bipm-cipm", 72)
  , ("first-csirt", 72) ]


end Nist
