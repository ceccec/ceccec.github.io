
/-- the handshake lemma: a coupler graph's edge ends are twice its edges, so when no qubit has more than four neighbours, 2·#couplers ≤ 4·#qubits (Sycamore: 176 ends of 88 couplers within 4 × 54). From Mathlib's `SimpleGraph.sum_degrees_eq_twice_card_edges`, `Finset.sum_le_sum`, `Finset.sum_const`, `Finset.card_univ`, `smul_eq_mul`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: processor-sycamore) -/
theorem textbook_sycamore_couplers {V : Type*} [Fintype V] [DecidableEq V] (G : SimpleGraph V) [DecidableRel G.Adj] (h : ∀ v, G.degree v ≤ 4) : 2 * G.edgeFinset.card ≤ Fintype.card V * 4 := by
  rw [← G.sum_degrees_eq_twice_card_edges, ← Finset.card_univ, ← smul_eq_mul, ← Finset.sum_const]
  exact Finset.sum_le_sum (fun v _ => h v)
