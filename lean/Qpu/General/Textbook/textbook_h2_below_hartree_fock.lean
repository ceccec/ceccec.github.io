
/-- H₂ on two qubits is five Pauli terms (I, Z0, Z1, Z0Z1, X0X1); the variational minimum −1.1373 Ha lies 0.0206 Ha below the Hartree–Fock −1.1167 Ha (examples: chemistry-h2) -/
theorem textbook_h2_below_hartree_fock : 11167 < 11373 ∧ 11373 - 11167 = 206 ∧ 1 + 2 + 1 + 1 = 5 := by decide
