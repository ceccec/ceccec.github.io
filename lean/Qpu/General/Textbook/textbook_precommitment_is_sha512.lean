
/-- a pulse commits to its successor's local random value by a hash: a value whose hash differs from the precommitment is not the value that was committed, whatever the hash (SHA-512 in the beacon, 512 bits). From Lean's `ne_of_apply_ne` (examples: attest-read-chain) -/
theorem textbook_precommitment_is_sha512 {α β : Type*} (hash : α → β) (committed revealed : α) (h : hash revealed ≠ hash committed) : revealed ≠ committed := ne_of_apply_ne hash h
