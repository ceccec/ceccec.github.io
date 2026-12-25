import Qpu.General.Nist.cnsa2IsApproved

namespace Nist

theorem cnsa2_is_approved_decide :
    cnsa2IsApproved "ML-KEM-1024" = true ∧ cnsa2IsApproved "ML-DSA-87" = true ∧
    cnsa2IsApproved "LMS" = true ∧
    cnsa2IsApproved "XMSS" = true ∧ cnsa2IsApproved "AES-256" = true ∧
    cnsa2IsApproved "SHA-384" = true ∧ cnsa2IsApproved "SHA-512" = true ∧
    cnsa2IsApproved "RSA-2048" = false ∧ cnsa2IsApproved "ML-KEM-768" = false ∧
    cnsa2IsApproved "SHA-256" = false ∧
      cnsa2IsApproved "SLH-DSA-256" = false ∧ cnsa2IsApproved "HSS/LMS" = false := by decide +kernel

end Nist
