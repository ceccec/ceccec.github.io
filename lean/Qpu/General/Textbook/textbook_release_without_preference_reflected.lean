import Qpu.General.Textbook.textbook_release_without_preference

/-- textbook_release_without_preference reflected by its shape (examples: repository-releasable) -/
@[reflection] theorem textbook_release_without_preference_reflected  : ((true) = (List.all [true, true, true] id)) ∧ ((false) = (List.all [false, true, true] id)) ∧ ((false) = (List.all [true, false, true] id)) ∧ ((false) = (List.all [true, true, false] id)) := ⟨Eq.symm (textbook_release_without_preference).1, Eq.symm (textbook_release_without_preference).2.1, Eq.symm (textbook_release_without_preference).2.2.1, Eq.symm (textbook_release_without_preference).2.2.2⟩
