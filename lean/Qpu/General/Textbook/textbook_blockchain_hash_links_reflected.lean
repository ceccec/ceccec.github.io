import Qpu.General.Textbook.textbook_blockchain_hash_links

/-- textbook_blockchain_hash_links reflected by its shape (examples: verify-blockchain-genesis, verify-blockchain-linked, verify-radar) -/
@[reflection] theorem textbook_blockchain_hash_links_reflected {V : Type*} (G : SimpleGraph V) {u v : V} (p : G.Walk u v) : ((p.length + 1) = (p.support.length)) ∧ ((0) = ((SimpleGraph.Walk.nil : G.Walk u u).length)) := ⟨Eq.symm (textbook_blockchain_hash_links G p).1, Eq.symm (textbook_blockchain_hash_links G p).2⟩
