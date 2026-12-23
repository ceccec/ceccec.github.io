import Qpu.Processing.QuantumGate.X

namespace Config

def securityHeaders : List (String × String) :=
  [ ("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'")
  , ("X-Content-Type-Options", "nosniff")
  , ("X-Frame-Options", "SAMEORIGIN")
  , ("Referrer-Policy", "strict-origin-when-cross-origin")
  , ("Cross-Origin-Opener-Policy", "same-origin-allow-popups")
  , ("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()") ]

-- Every Payload CMS v3 UI possibility surfaced by the Post-Quantum Payload Studio.

end Config
