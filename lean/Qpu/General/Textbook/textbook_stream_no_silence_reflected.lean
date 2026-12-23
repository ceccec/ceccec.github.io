import Qpu.General.Textbook.textbook_stream_no_silence
import Qpu.Physics.EnergyGap.gap

/-- textbook_stream_no_silence reflected by its shape (examples: repository-status-no-silence) -/
@[reflection] theorem textbook_stream_no_silence_reflected (gap beat : Nat) (h : gap ≤ beat) (hb : beat ≤ 1000) (σ : Nat) : σ - (1000) ≤ σ - (gap) := Nat.sub_le_sub_left (textbook_stream_no_silence gap beat h hb) σ
