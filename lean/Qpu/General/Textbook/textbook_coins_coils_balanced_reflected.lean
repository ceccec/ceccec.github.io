import Qpu.General.Lattice.coins
import Qpu.General.Textbook.textbook_coins_coils_balanced

/-- textbook_coins_coils_balanced reflected by its shape (examples: repository-reactor, repository-plasma, chat-account) -/
@[reflection] theorem textbook_coins_coils_balanced_reflected (coins coils debits credits : Nat) (hd : debits = coins + coils) (hc : credits = coins + coils) (σ : Nat) : σ - (0) = σ - (debits - credits) := congrArg (σ - ·) (Eq.symm (textbook_coins_coils_balanced coins coils debits credits hd hc))
