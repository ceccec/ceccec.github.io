
namespace PhysicalConstant

def bytes (row : String) : List UInt8 := row.toUTF8.data.toList

end PhysicalConstant
