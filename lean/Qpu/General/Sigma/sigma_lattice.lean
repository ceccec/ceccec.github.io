import Qpu.General.Lattice.faces
import Qpu.General.Lattice.vertices
import Qpu.General.Sigma.sigma_midpoint
import Qpu.General.Sigma.sigma_reflect

/-- LATTICE: the unit's own constants reflect too — the faces at their midpoint (2·faces), and the seat hop across the
    involution is self-inverse (faces − (faces − vertices) = vertices). -/
theorem sigma_lattice : 2 * faces - faces = faces ∧ faces - (faces - vertices) = vertices :=
  ⟨sigma_midpoint (2 * faces) faces rfl, sigma_reflect faces vertices (Nat.le_of_ble_eq_true rfl)⟩
