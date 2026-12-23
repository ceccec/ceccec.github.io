
namespace Config

/-- The PBKDF2 iteration counts Payload can hash a password with (`auth.passwordHashIterations`). -/
def passwordHashChoices : List Nat := [100000, 600000]


end Config
