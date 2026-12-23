
/-- Quantum OS CAD B-Rep cuboctahedron topology: twelve vertices, fourteen faces and twenty-four edges satisfy Euler's formula V + F = E + 2 across dual shells (`2 * 14 = 28`). -/
theorem textbook_cad_cuboctahedron_euler :
    12 + 14 = 24 + 2 ∧ 2 * 14 = 28 := by decide
