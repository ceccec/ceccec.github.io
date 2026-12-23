
/-- only an authenticated team member whose team role allows factoring the test integer and has no cannot rule may factor the test integer -/
theorem textbook_team_factors_test_integer (authenticated hasTeam roleAllowed cannot : Bool) :
    (authenticated && hasTeam && roleAllowed && !cannot) = true ↔
    authenticated = true ∧ hasTeam = true ∧ roleAllowed = true ∧ cannot = false := by
  revert authenticated hasTeam roleAllowed cannot
  decide
