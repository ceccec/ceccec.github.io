import Qpu.General.Lms.leaves
import Qpu.General.Prose.QuantumProcessingAudit
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.Verify.MlKem.of

namespace Config

def workerRoutes : List String := ["/", "/mcp", "/api/*", "/.well-known/*"]

-- The headers every answer of the Worker and every static asset leaves with, each as its own specification names it:
-- Content-Security-Policy (W3C CSP Level 3), X-Content-Type-Options (WHATWG Fetch), X-Frame-Options (RFC 7034),
-- Referrer-Policy (W3C Referrer Policy), Permissions-Policy (W3C Permissions Policy). Strict-Transport-Security
-- (RFC 6797) is not in the list: it is enabled on the zone, the tenant's act (quantumProcessingAudit_s27).

end Config
