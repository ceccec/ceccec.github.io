import Qpu.General.Octave.c

/-- the security audit from the client and the developer perspectives merged as one: the same count of checks from either side, c + d = d + c. From Mathlib's `add_comm` (examples: audit-security) -/
theorem textbook_security_perspectives (c d : Nat) : c + d = d + c := add_comm c d
