
/-- the scannable stream: thirty-six frames (one per character of a UUID) of 108 milliseconds (the third harmonic) are 3888 milliseconds, the vortex period (432 × 9); a single frame links nothing, a stream reads the address (examples: verify-scan, css-media) -/
theorem textbook_scan_stream : 36 * 108 = 432 * 9 := by decide
