import Qpu.General.Textbook.textbook_scan_stream

/-- textbook_scan_stream reflected by its shape, equality (examples: verify-scan, css-media) -/
@[reflection] theorem textbook_scan_stream_reflected (σ : Nat) : σ - (432 * 9) = σ - (36 * 108) := congrArg (σ - ·) (Eq.symm (textbook_scan_stream))
