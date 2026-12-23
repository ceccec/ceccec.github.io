import Qpu.General.Iso.standards
import Qpu.General.Movie.carries
import Qpu.Physics.HilbertSpace.i

namespace Config

def dnodeTypes : List (String × Nat) := (List.range dnodeObjects.length).map (fun i => (dnodeObjects.getD i "", i + 1))

-- The variant types every theorem product carries: worked examples, cuboctahedron witnesses, kernel theorem entanglements, prover dualities and the use cases the standards define (Iso.useCases).

end Config
