import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.two

namespace Vocabulary

/-- A two-by-two integer matrix, row by row. -/
structure Mat where
  /-- row one, column one -/
  a : Int
  /-- row one, column two -/
  b : Int
  /-- row two, column one -/
  c : Int
  /-- row two, column two -/
  d : Int
  deriving DecidableEq, Repr





/-- The sum of two matrices. -/
def Mat.add (m n : Mat) : Mat := ⟨m.a + n.a, m.b + n.b, m.c + n.c, m.d + n.d⟩






/-- The matrix applied to a state. -/
def Mat.apply (m : Mat) (v : Vec) : Vec := (m.a * v.1 + m.b * v.2, m.c * v.1 + m.d * v.2)






/-- The determinant. -/
def Mat.det (m : Mat) : Int := m.a * m.d - m.b * m.c






/-- The product of two matrices. -/
def Mat.mul (m n : Mat) : Mat :=
  ⟨m.a * n.a + m.b * n.c, m.a * n.b + m.b * n.d, m.c * n.a + m.d * n.c, m.c * n.b + m.d * n.d⟩






/-- The permanent: the determinant with every sign positive. -/
def Mat.perm (m : Mat) : Int := m.a * m.d + m.b * m.c






/-- The trace. -/
def Mat.trace (m : Mat) : Int := m.a + m.d






/-- The transpose. -/
def Mat.transpose (m : Mat) : Mat := ⟨m.a, m.c, m.b, m.d⟩



end Vocabulary
