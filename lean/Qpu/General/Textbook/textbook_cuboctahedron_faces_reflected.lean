import Qpu.General.Lattice.faces
import Qpu.General.MachineLearning.CausalInference.triangle
import Qpu.General.Textbook.textbook_cuboctahedron_faces

/-- textbook_cuboctahedron_faces reflected by its shape (examples: verify-witnesses, fold-next) -/
@[reflection] theorem textbook_cuboctahedron_faces_reflected {α : Type*} (faces : Finset α) (triangle : α → Prop) [DecidablePred triangle] : (faces.card) = ((faces.filter triangle).card + (faces.filter (fun x => ¬ triangle x)).card) := Eq.symm (textbook_cuboctahedron_faces faces triangle)
