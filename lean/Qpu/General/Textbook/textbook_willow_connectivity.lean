
/-- the handshake lemma: the degrees of a graph sum to twice its edges, so the average connectivity is 2E/N (Willow's 182 couplers on 105 qubits: 364/105 ≈ 3.47). From Mathlib's `SimpleGraph.sum_degrees_eq_twice_card_edges` (examples: processor-willow) -/
theorem textbook_willow_connectivity {V : Type*} [Fintype V] [DecidableEq V] (G : SimpleGraph V) [DecidableRel G.Adj] :
    ∑ v, G.degree v = 2 * G.edgeFinset.card :=
  G.sum_degrees_eq_twice_card_edges
