import Qpu.General.Hmac.ipad
import Qpu.General.Hmac.opad

namespace Hmac

/-- The two pads differ in exactly the bits their exclusive or states. -/
theorem pads_differ : ipad ^^^ opad = 0x6a := by decide

end Hmac
