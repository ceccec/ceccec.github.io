import Qpu.General.Lattice.amplitudes
import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.discloses

theorem discloses_the_address_alone : discloses amplitudes = addressBytes := by decide +kernel
