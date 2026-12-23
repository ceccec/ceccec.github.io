import Qpu.Processing.Verify.Correct.vectors

namespace Nist

/-- The sixteen live paginated public NIST registries serving thousands of products and millions of variant options. -/
def registries : List String :=
  [ "rmm-opendata"
  , "nvd-cves"
  , "nvd-cpes"
  , "acvp-vectors"
  , "beacon-pulses"
  , "codata-constants"
  , "csrc-publications"
  , "csrc-projects"
  , "csrc-cprt"
  , "csrc-glossary"
  , "csrc-cmvp"
  , "nist-education"
  , "nestr-education"
  , "nist-research-library"
  , "srm-calibrations"
  , "nist-sitemap" ]


end Nist
