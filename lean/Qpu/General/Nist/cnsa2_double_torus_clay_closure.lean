import Qpu.General.Nist.cnsa2ClayLayers
import Qpu.General.Nist.cnsa2DoubleTorusOctants

namespace Nist

theorem cnsa2_double_torus_clay_closure :
    cnsa2DoubleTorusOctants = 8 ∧ cnsa2ClayLayers = 7 ∧ 6 + 1 = cnsa2ClayLayers ∧
    16 / cnsa2DoubleTorusOctants = 2 ∧ 16 % cnsa2DoubleTorusOctants = 0 := by decide +kernel

end Nist
