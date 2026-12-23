import Qpu.Application.Shor.gcd
import Qpu.Application.Shor.period
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.coins

/-- Every door, including moduli past the five-bit comparison 21.
    2 mod 35 has order 12 and splits into 7 × 5.
    2 mod 77 has order 30 and splits into 7 × 11.
    2 mod 7 has odd order 3, so the half-root step does not run.
    3 mod 7 has order 6 and 3³ ≡ −1, so the root is trivial.
    gcd(14, 21) = 7 is Euclid, before any period.
    2048 = 2¹¹ is trial, not a period. -/
theorem shor_cases :
    period 2 35 = 12 ∧ gcd (powMod 2 6 35 - 1) 35 = 7 ∧ gcd (powMod 2 6 35 + 1) 35 = 5 ∧
    period 2 77 = 30 ∧ gcd (powMod 2 15 77 - 1) 77 = 7 ∧ gcd (powMod 2 15 77 + 1) 77 = 11 ∧
    period 2 7 = 3 ∧ period 2 7 % coins = 1 ∧
    period 3 7 = 6 ∧ powMod 3 3 7 + 1 = 7 ∧
    gcd 14 21 = 7 ∧
    2048 = 2 ^ 11 := by decide
