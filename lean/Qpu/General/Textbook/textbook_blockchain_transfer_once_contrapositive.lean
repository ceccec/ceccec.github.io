import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_blockchain_transfer_once

/-- the contrapositive of textbook_blockchain_transfer_once (examples: verify-blockchain-transfer-once) -/
@[reflection] theorem textbook_blockchain_transfer_once_contrapositive (a b k : Nat) : ¬ ((a - k) + (b + k) = a + b) → ¬ ((k ≤ a)) := fun hc hh => hc (textbook_blockchain_transfer_once a b k hh)
