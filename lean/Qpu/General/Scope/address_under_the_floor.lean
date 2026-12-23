import Qpu.General.Scope.groverFloor
import Qpu.General.Scope.groverReach

theorem address_under_the_floor : groverReach < groverFloor := by decide +kernel
