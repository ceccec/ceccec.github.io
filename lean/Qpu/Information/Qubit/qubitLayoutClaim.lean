import Qpu.Claims.Claim
import Qpu.General.HexbitChallenges.register
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.qubits
import Qpu.Information.Qubit.rows

namespace Qubit

/-- The qubit-layout claim, proved by `effective_formula` and `couplers_formula`. -/
def qubitLayoutClaim : Qpu.Claim :=
  { theoremName := "Qubit.couplers_formula"
    source := "lean/Qpu/Information/Qubit.lean"
    wave := "3.3"
    context :=
      { title := "Address-defined qubit register layout"
        subject := "quantum register architecture"
        problem :=
          "A quantum register needs a deterministic qubit layout with bounded local connectivity."
        solution :=
          "Arrange qubits in address-defined rows, couple adjacent qubits within each row, and couple corresponding qubits between consecutive rows."
        technicalEffect :=
          "The register has computable qubit and coupler counts for every supported width."
        assertion :=
          "The register's qubit and coupler counts are determined by its address-defined row structure."
        evidence := ["Qubit.effective_formula", "Qubit.couplers_formula"]
        dependsOn := []
        kind := .patent
        hardware := true } }


end Qubit
