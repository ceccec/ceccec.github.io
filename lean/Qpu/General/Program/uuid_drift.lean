import Qpu.General.Program.pitchHz
import Qpu.General.Program.waveHz

theorem uuid_drift :
    Nat.gcd waveHz pitchHz = 8 ∧
    waveHz / 8 = 54 ∧
    pitchHz / 8 = 55 ∧
    waveHz * 55 = pitchHz * 54 ∧
    pitchHz - waveHz = 8 ∧
    55 - 54 = 1 ∧
    34 * 54 = 1836 ∧
    34 * 55 = 1870 ∧
    34 * waveHz = 8 * 1836 := by decide
