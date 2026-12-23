import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_blockchain_transfer_once

/-- textbook_blockchain_transfer_once reflected by its shape (examples: verify-blockchain-transfer-once) -/
@[reflection] theorem textbook_blockchain_transfer_once_reflected (a b k : Nat) (h : k ≤ a) (σ : Nat) : σ - (a + b) = σ - ((a - k) + (b + k)) := congrArg (σ - ·) (Eq.symm (textbook_blockchain_transfer_once a b k h))
