import Qpu.Physics.Laureate.field
import Qpu.Physics.PhysicalConstant.value

namespace Config

def catalogVariantTypes : List String := dnodeTypes.map Prod.fst
-- The dnode type field decided: the catalogue list is the object table read by name, each value is its place in that
-- table counted from one, and the table fits inside the byte the published format gives dn_type.

-- The ACVP cases a second product tests ("products testing products via product variants"): an algorithm, the field and value
-- that pick its cases (the file's mode or a test-group field), and the mode whose port function checks each such case's own output,
-- as the native ports state them (sigGen by sigVer, encapsulation by decapsulation, encrypt by decrypt). A case not picked here is
-- checked against the ACVP reference output alone.

end Config
