/-
  POST-QUANTUM CRYPTOGRAPHY — NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), AND GROVER FLOORS.

  Plain Lean 4 core, no Mathlib, no `sorry`, zero axioms beyond kernel evaluation (`by decide`).
  Defines the exact 9 NIST parameter-set tuples consumed by `scripts/verify/pqc.ts` so runtime PQC checks
  verify live `node:crypto` against the kernel-checked specification.
-/

namespace PQC

/-- FIPS 203 ML-KEM parameter tuples: (nistCategory, publicKeyBytes, ciphertextBytes, sharedKeyBytes). -/
def mlKemParams : List (Nat × Nat × Nat × Nat) :=
  [(1, 800, 768, 32), (3, 1184, 1088, 32), (5, 1568, 1568, 32)]

/-- FIPS 204 ML-DSA parameter tuples: (nistCategory, publicKeyBytes, signatureBytes). -/
def mlDsaParams : List (Nat × Nat × Nat) :=
  [(2, 1312, 2420), (3, 1952, 3309), (5, 2592, 4627)]

/-- FIPS 205 SLH-DSA SHA2 small-signature parameter tuples: (nistCategory, publicKeyBytes, signatureBytes). -/
def slhDsaParams : List (Nat × Nat × Nat) :=
  [(1, 32, 7856), (3, 48, 16224), (5, 64, 29792)]

theorem fips203_ml_kem_params_monotone_and_shared_key_thirty_two :
  mlKemParams.length = 3
  ∧ mlKemParams.all (fun row => row.2.2.2 == 32 && row.2.2.1 ≤ row.2.1 && row.1 ≥ 1)
  ∧ (mlKemParams[0]!.2.1 < mlKemParams[1]!.2.1)
  ∧ (mlKemParams[1]!.2.1 < mlKemParams[2]!.2.1)
  ∧ (mlKemParams[0]!.2.2.1 < mlKemParams[1]!.2.2.1)
  ∧ (mlKemParams[1]!.2.2.1 < mlKemParams[2]!.2.2.1) := by decide

theorem fips204_ml_dsa_params_monotone_and_positive :
  mlDsaParams.length = 3
  ∧ mlDsaParams.all (fun row => row.2.1 > 0 && row.2.2 > row.2.1)
  ∧ (mlDsaParams[0]!.2.1 < mlDsaParams[1]!.2.1)
  ∧ (mlDsaParams[1]!.2.1 < mlDsaParams[2]!.2.1)
  ∧ (mlDsaParams[0]!.2.2 < mlDsaParams[1]!.2.2)
  ∧ (mlDsaParams[1]!.2.2 < mlDsaParams[2]!.2.2) := by decide

theorem fips205_slh_dsa_params_monotone_and_positive :
  slhDsaParams.length = 3
  ∧ slhDsaParams.all (fun row => row.2.1 ≥ 32 && row.2.2 > row.2.1)
  ∧ (slhDsaParams[0]!.2.1 < slhDsaParams[1]!.2.1)
  ∧ (slhDsaParams[1]!.2.1 < slhDsaParams[2]!.2.1)
  ∧ (slhDsaParams[0]!.2.2 < slhDsaParams[1]!.2.2)
  ∧ (slhDsaParams[1]!.2.2 < slhDsaParams[2]!.2.2) := by decide

theorem all_nine_fips_pqc_parameter_sets_span_categories_one_to_five :
  mlKemParams.length + mlDsaParams.length + slhDsaParams.length = 9
  ∧ (mlKemParams.map (·.1) ++ mlDsaParams.map (·.1) ++ slhDsaParams.map (·.1)).all
      (fun cat => cat == 1 || cat == 2 || cat == 3 || cat == 5) := by decide

theorem grover_halved_symmetric_floors_meet_128_bit_minimum :
  (256 / 2 ≥ 128) ∧ (384 / 2 ≥ 192) ∧ (512 / 2 ≥ 256) ∧ (128 / 2 < 128) := by decide

end PQC
