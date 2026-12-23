
namespace Cryostat

/-- The ambient maximum of the device's maker, 308.15 K (308150000 µK), divided by the free qubits of every UUID, 122 · 2^122,
    is below 10 mK (10000 µK): true arithmetic, by `Nat.lt_of_lt_of_le`, `Nat.mul_le_mul_left` and `Nat.pow_le_pow_right`.
    It is a quotient of a temperature figure by a count of states, never the temperature of a qubit: temperature is intensive
    (`temperature_is_intensive`), so this quotient decides nothing of clause 3.4.10, which `coldEnough` decides only on a
    temperature a device measures. -/
theorem quotient_of_bound_by_states : (308150000 : Nat) < 10000 * (122 * 2 ^ 122) :=
  Nat.lt_of_lt_of_le (show (308150000 : Nat) < 10000 * (122 * 2 ^ 10) by decide)
    (Nat.mul_le_mul_left 10000 (Nat.mul_le_mul_left 122 (Nat.pow_le_pow_right (by decide) (by decide))))

end Cryostat
/-- info: 'Cryostat.quotient_of_bound_by_states' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.quotient_of_bound_by_states
