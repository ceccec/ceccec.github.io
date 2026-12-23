import Qpu.General.Config.catalogVariantTypes
import Qpu.General.Config.dnodeTypeBits

namespace Config

theorem dnode_type_is_variant_type :
    catalogVariantTypes = dnodeTypes.map Prod.fst ∧
    dnodeTypes.map Prod.snd = (List.range dnodeObjects.length).map (· + 1) ∧
    dnodeObjects.length < 2 ^ dnodeTypeBits := by decide

end Config
