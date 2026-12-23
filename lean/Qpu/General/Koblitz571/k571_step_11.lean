import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz571.f571

namespace Koblitz

theorem k571_step_11 : sqRun f571 0x63cef92c5ec738ac203bb774bcde9c3c4333c8d740815fa81244df3db97d3abe573c9c1ba8272cd982c6151601debb95f590353c2303be8acf14c23752bcfbba065ee70e1db0a3 21 = 0x2 := by decide +kernel

end Koblitz
