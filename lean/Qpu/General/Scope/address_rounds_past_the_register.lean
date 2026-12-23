import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.byteBits
import Qpu.General.Scope.registerFree

theorem address_rounds_past_the_register : addressBytes * byteBits > registerFree := by decide +kernel
