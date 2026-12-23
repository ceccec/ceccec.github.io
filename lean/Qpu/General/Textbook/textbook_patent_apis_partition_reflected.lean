import Qpu.General.Textbook.textbook_patent_apis_partition

/-- textbook_patent_apis_partition reflected by its shape (examples: patents-plan) -/
@[reflection] theorem textbook_patent_apis_partition_reflected {α : Type*} (s : Finset α) (keyed : α → Prop) [DecidablePred keyed] : (s.card) = ((s.filter keyed).card + (s.filter fun a => ¬ keyed a).card) := Eq.symm (textbook_patent_apis_partition s keyed)
