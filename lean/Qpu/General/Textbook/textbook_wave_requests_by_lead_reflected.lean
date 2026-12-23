import Qpu.General.Sha3.l
import Qpu.General.Textbook.textbook_wave_requests_by_lead

/-- textbook_wave_requests_by_lead reflected by its shape (examples: wave-requests) -/
@[reflection] theorem textbook_wave_requests_by_lead_reflected {Lead : Type} [Fintype Lead] (Request : Lead → Type) [∀ l, Fintype (Request l)] : (∑ l, Fintype.card (Request l)) = (Fintype.card (Σ l, Request l)) := Eq.symm (textbook_wave_requests_by_lead Request)
