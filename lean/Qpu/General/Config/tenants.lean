
namespace Config

/-- The domains bound to the Worker, each with its tenant: Wrangler's routes, the hosts served free and the hosts the site names, from this one list. -/
def tenants : List (String × String) := [("qpu.uuidna.com", "uuidna"), ("qpu.psg.bg", "psg")]


end Config
