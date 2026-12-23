import Qpu.General.Lattice.coins
import Qpu.General.Textbook.textbook_coins_coils_balanced

/-- the contrapositive of textbook_coins_coils_balanced (examples: repository-reactor, repository-plasma, chat-account) -/
@[reflection] theorem textbook_coins_coils_balanced_contrapositive (coins coils debits credits : Nat) : ¬ (debits - credits = 0) → ¬ ((debits = coins + coils) ∧ (credits = coins + coils)) := fun hc hh => hc (textbook_coins_coils_balanced coins coils debits credits hh.1 hh.2)
