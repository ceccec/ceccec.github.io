import Qpu.General.Textbook.textbook_stream_no_silence
import Qpu.Physics.EnergyGap.gap

/-- the contrapositive of textbook_stream_no_silence (examples: repository-status-no-silence) -/
@[reflection] theorem textbook_stream_no_silence_contrapositive (gap beat : Nat) : ¬ (gap ≤ 1000) → ¬ ((gap ≤ beat) ∧ (beat ≤ 1000)) := fun hc hh => hc (textbook_stream_no_silence gap beat hh.1 hh.2)
