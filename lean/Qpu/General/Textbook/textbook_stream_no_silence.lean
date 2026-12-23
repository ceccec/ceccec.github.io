import Qpu.Physics.EnergyGap.gap

/-- every gap within the heartbeat and the heartbeat within a second put every gap within a second. From Mathlib's `le_trans` (examples: repository-status-no-silence) -/
theorem textbook_stream_no_silence (gap beat : Nat) (h : gap ≤ beat) (hb : beat ≤ 1000) : gap ≤ 1000 := le_trans h hb
