/-
  NAVIER-STOKES — TIME REVERSAL IS AN INVOLUTION, AND VISCOSITY IS EXACTLY WHAT BREAKS IT.

  Time reversal u′(x,t) = −u(x,−t), p′(x,t) = p(x,−t) (forcing f′(x,t) = f(x,−t)) gives, term by term, ∂ₜu′ = +(∂ₜu),
  (u′·∇)u′ = +((u·∇)u), ∇p′ = +(∇p) and νΔu′ = −(νΔu), all at (x,−t). So u′ solves the same equations with ν replaced by
  −ν: the Euler equations (ν = 0) are invariant, and Navier–Stokes with ν ≠ 0 is not. The viscous term flips because it
  is linear in u and carries no time derivative to supply the compensating sign. (Majda–Bertozzi, Vorticity and
  Incompressible Flow, ch. 1.)

  THE SIGN TABLE IS THE DEFINITION HERE, computed by hand as above: a record of the four signs, with T negating the
  viscous one. No PDE, field or derivative is represented. Failing to be time-reversible is also not the same as
  dissipation, which is the energy identity d/dt ½‖u‖² = −ν‖∇u‖² (not formalised). The Clay problem (Fefferman, the
  official description) fixes ν > 0 and asks for global smooth solutions in ℝ³ or a breakdown — off the fixed set of T,
  whose fixed points are the inviscid equations the prize excludes.
-/

-- The hex clusters are lists the kernel walks member by member; the walk is deeper than the default limit.
set_option maxRecDepth 100000

/-- THE HEXBIT CLUSTER: the four signs −2…1 (one hexbit's worth, 2 bits) on each of the four terms — 4⁴ = 256 sign
    tables, two hex digits. Every law below is decided by the kernel on every member (`decide`), never assumed. -/
def hexbitInts : List Int := [-2, -1, 0, 1]

namespace Formal.NavierStokes

/-- The sign each term carries under T : (t,u) ↦ (−t,−u). -/
structure Terms where
  timeDerivative : Int
  convective     : Int
  pressure       : Int
  viscous        : Int
  deriving DecidableEq, Repr

/-- T applied to the term signs: only the viscous sign flips (the hand computation above). -/
def T (s : Terms) : Terms :=
  { timeDerivative := s.timeDerivative, convective := s.convective,
    pressure := s.pressure, viscous := -s.viscous }

def navierStokes : Terms := ⟨1, 1, 1, 1⟩
/-- Euler is Navier-Stokes at ν = 0: the viscous term is absent, i.e. carries no sign. -/
def euler : Terms := ⟨1, 1, 1, 0⟩

/-- Every sign table with each sign in the hexbit cluster. -/
def hexTables : List Terms :=
  hexbitInts.flatMap fun a => hexbitInts.flatMap fun b => hexbitInts.flatMap fun c => hexbitInts.map fun d => ⟨a, b, c, d⟩

/-- T² = id on every sign table of the cluster — whatever the viscosity. -/
theorem reversal_is_an_involution : hexTables.all (fun s => T (T s) == s) = true := by decide

/-- Euler is invariant: T fixes it. -/
theorem euler_is_time_reversible : T euler = euler := by decide

/-- Navier-Stokes is NOT invariant, and the viscous term is the only one that differs. -/
theorem viscosity_breaks_time_reversal :
    T navierStokes ≠ navierStokes ∧
    (T navierStokes).timeDerivative = navierStokes.timeDerivative ∧
    (T navierStokes).convective = navierStokes.convective ∧
    (T navierStokes).pressure = navierStokes.pressure ∧
    (T navierStokes).viscous ≠ navierStokes.viscous := by decide

/-- T fixes a sign table exactly when its viscous sign is zero: the fixed points are exactly the inviscid equations —
    at every table of the cluster. -/
theorem fixed_points_are_exactly_the_inviscid : hexTables.all (fun s => (T s == s) == (s.viscous == 0)) = true := by
  decide

end Formal.NavierStokes
