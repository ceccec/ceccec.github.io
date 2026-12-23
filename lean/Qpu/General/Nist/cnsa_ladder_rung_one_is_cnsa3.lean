import Qpu.General.Nist.cnsaRungCapacityBits
import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Rung one reproduces the CNSA 3.0 draft exactly, in the same register terms that draft derives,
so the ladder is read off a rung that already exists rather than invented here. -/
theorem cnsa_ladder_rung_one_is_cnsa3 :
    cnsaRungKeyBits _root_.seed = _root_.bits * (_root_.bits / _root_.coins)
      ∧ cnsaRungFloorBits _root_.seed = _root_.bits * _root_.vertices
      ∧ cnsaRungCapacityBits _root_.seed = _root_.bits * _root_.bits := by decide +kernel

end Nist
