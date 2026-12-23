
namespace Iso

/-- ISO 20022: a message is named by four letters for its business area, three digits for the message, three for the
    variant and two for the version, as in `pacs.008.001.08`: twelve characters between the dots. -/
theorem message_identifier : 4 + 3 + 3 + 2 = 12 ∧ "pacs.008.001.08".length = 12 + 3 := by decide

end Iso
