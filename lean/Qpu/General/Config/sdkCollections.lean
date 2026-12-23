import Qpu.General.Iso.clauses
import Qpu.General.Iso.standards
import Qpu.General.Movie.served
import Qpu.Processing.QuantumComputer.Wiring

namespace Config

def sdkCollections : List String := ["variantTypes", "variantOptions", "products", "variants", "computations", "standards", "clauses"]

-- Every Payload Global served through standard Payload REST (/api/globals/{slug}), eliminating manual custom routes.

end Config
