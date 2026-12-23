
/-- a chain of blocks joined by hash links, as a walk from the genesis block, holds one more block than links: n blocks carry n − 1 hash links, and the genesis block alone carries none (ISO 22739:2024 3.6, 3.4, 3.44, 3.47; NISTIR 8202 §3.7). From Mathlib's `SimpleGraph.Walk.length_support` and `SimpleGraph.Walk.length_nil` (examples: verify-blockchain-genesis, verify-blockchain-linked, verify-radar) -/
theorem textbook_blockchain_hash_links {V : Type*} (G : SimpleGraph V) {u v : V} (p : G.Walk u v) :
    p.support.length = p.length + 1 ∧ (SimpleGraph.Walk.nil : G.Walk u u).length = 0 :=
  ⟨p.length_support, SimpleGraph.Walk.length_nil⟩
