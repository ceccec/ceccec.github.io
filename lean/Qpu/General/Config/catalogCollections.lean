import Qpu.General.AesGcm
import Qpu.Physics.Laureate.field
import Qpu.Processing.QuantumGate.two
import Qpu.Processing.Verify.MlKem.of

namespace Config

def catalogCollections : List String := ["variantTypes", "variantOptions", "products", "variants"]

-- dn_type, the first field of a ZFS dnode: the object type, which selects how every other field of that object is
-- read. The published on-disk format gives that field one byte, so 256 object types are addressable; a nibble would
-- hold sixteen, and the enumeration ZFS itself ships passes sixteen entries, so the byte is what is ported. The
-- reserved variant bits of a UUID are two and are not this field, so nothing here touches the 122 free qubits.

end Config
