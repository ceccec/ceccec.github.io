import Qpu.General.Textbook.textbook_repair_partitions

/-- textbook_repair_partitions reflected by its shape (examples: audit-repair) -/
@[reflection] theorem textbook_repair_partitions_reflected {Advisory : Type} [DecidableEq Advisory] (advisories unfixable : Finset Advisory) (h : unfixable ⊆ advisories) : (advisories.card - unfixable.card) = ((advisories \ unfixable).card) := Eq.symm (textbook_repair_partitions advisories unfixable h)
