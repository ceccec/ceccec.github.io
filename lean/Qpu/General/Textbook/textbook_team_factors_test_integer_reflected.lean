import Qpu.General.Textbook.textbook_team_factors_test_integer

/-- textbook_team_factors_test_integer reflected by its shape -/
@[reflection] theorem textbook_team_factors_test_integer_reflected (authenticated hasTeam roleAllowed cannot : Bool) :
    (authenticated = true ∧ hasTeam = true ∧ roleAllowed = true ∧ cannot = false) ↔
    (authenticated && hasTeam && roleAllowed && !cannot) = true :=
  (textbook_team_factors_test_integer authenticated hasTeam roleAllowed cannot).symm
