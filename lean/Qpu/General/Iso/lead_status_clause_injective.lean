import Qpu.Processing.QuantumGate.g

namespace Iso

/-- The five statuses of a lead, in their order served, partial, blocked, out of scope, open, each bound to the ISO 9001:2015 clause that
defines that state of a requirement: 8.6 (release of products and services), 8.7 (control of nonconforming outputs), 10.2 (nonconformity
and corrective action, recorded with its date and evidence), 4.3 (determining the scope of the quality management system), 8.2.2
(determining the requirements for products and services). No two statuses share a clause: the clause vector has a left inverse, so it is
injective. From Mathlib's `Function.LeftInverse.injective`. -/
theorem lead_status_clause_injective : Function.Injective ![("8.6" : String), "8.7", "10.2", "4.3", "8.2.2"] :=
  Function.LeftInverse.injective (g := fun s => if s = "8.6" then 0 else if s = "8.7" then 1 else if s = "10.2" then 2 else
    if s = "4.3" then 3 else 4) (by decide)

end Iso
