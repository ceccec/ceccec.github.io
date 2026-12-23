import Qpu.General.Lattice.quantum

namespace Nist

/-- The twelve formal laboratory disciplines served by QPU products via Antigravity plugin suites. -/
def labDisciplines : List (String × String × String) :=
  [ ("cryptographic-cmvp-cstl", "FIPS-140-3", "qpu")
  , ("metrology-iso17025", "ISO-17025", "science-overview")
  , ("quantum-computing-qpu", "ISO-4879", "qpu")
  , ("cad-mcad-ecad-cae", "STEP-AP242-SPICE", "cad")
  , ("robotics-sim2real", "MuJoCo-IEEE-P1872", "robotics")
  , ("chemistry-cheminformatics", "IUPAC-RDKit-ChEMBL", "chemistry")
  , ("structural-biology", "PDBx-mmCIF-UniProt", "structural-biology")
  , ("genomics-bioinformatics", "GA4GH-ClinVar", "genomics")
  , ("mass-spectrometry", "NIST-AMDIS-MS2", "mass-spectrometry")
  , ("scientific-literature-curation", "ISO-690", "scientific-literature")
  , ("cloud-web-mobile-devops", "Workers-W3C-OAuth2", "cloudflare")
  , ("design-commerce-workspace", "Figma-Stripe-Workspace", "figma") ]


end Nist
