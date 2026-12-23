
namespace Nist

/-- The fourteen public cross-verification domains (10 NIST domains + 4 peer standards/catalog domains). -/
def crossVerifyDomains : List String :=
  [ "www.nist.gov"
  , "csrc.nist.gov"
  , "physics.nist.gov"
  , "beacon.nist.gov"
  , "nestr.nist.gov"
  , "data.nist.gov"
  , "nvd.nist.gov"
  , "pages.nist.gov"
  , "tsapps.nist.gov"
  , "www.time.gov"
  , "www.iso.org"
  , "opendata.cern.ch"
  , "www.rfc-editor.org"
  , "qpu.uuidna.com" ]


end Nist
