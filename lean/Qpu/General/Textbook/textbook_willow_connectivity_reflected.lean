import Qpu.General.Textbook.textbook_willow_connectivity

/-- textbook_willow_connectivity reflected by its shape (examples: processor-willow) -/
@[reflection] theorem textbook_willow_connectivity_reflected {V : Type*} [Fintype V] [DecidableEq V] (G : SimpleGraph V) [DecidableRel G.Adj] : (2 * G.edgeFinset.card) = (∑ v, G.degree v) := Eq.symm (textbook_willow_connectivity G)
