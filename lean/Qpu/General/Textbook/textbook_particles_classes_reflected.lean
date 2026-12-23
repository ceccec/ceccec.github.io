import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_particles_classes

/-- textbook_particles_classes reflected by its shape (examples: textbook-particles, textbook-particles-control) -/
@[reflection] theorem textbook_particles_classes_reflected {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : (∑ k ∈ t, (s.filter (fun x => f x = k)).card) = (s.card) := Eq.symm (textbook_particles_classes f s t h)
