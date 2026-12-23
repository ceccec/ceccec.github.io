
namespace Config

/-- The most PBKDF2 iterations the Workers runtime runs in one call. -/
def workerHashLimit : Nat := (_root_.vertices + _root_.coins) ^ (_root_.n + _root_.coins)


end Config
