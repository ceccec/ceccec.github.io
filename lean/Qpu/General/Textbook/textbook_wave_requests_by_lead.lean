import Qpu.General.Sha3.l

/-- a wave's requests grouped by lead number the sum over the leads of each lead's requests (3 + 2 + 7 · 3 + 1 + 1 = 28). From Mathlib's `Fintype.card_sigma` (examples: wave-requests) -/
theorem textbook_wave_requests_by_lead {Lead : Type} [Fintype Lead] (Request : Lead → Type) [∀ l, Fintype (Request l)] :
  Fintype.card (Σ l, Request l) = ∑ l, Fintype.card (Request l) := Fintype.card_sigma
