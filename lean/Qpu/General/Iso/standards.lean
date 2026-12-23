import Qpu.General.Iso.Standard
import Qpu.General.Iso.architecture_view_correspondences
import Qpu.General.Iso.atomic_nucleon_states
import Qpu.General.Iso.calendar_cycle
import Qpu.General.Iso.citation_elements_states
import Qpu.General.Iso.country_codes
import Qpu.General.Iso.currency_codes
import Qpu.General.Iso.declared_only_whole
import Qpu.General.Iso.dlt_architecture_layers
import Qpu.General.Iso.dlt_digest_space
import Qpu.General.Iso.document_identification_states
import Qpu.General.Iso.doi_registrant_length
import Qpu.General.Iso.entropy_vacuum_log_zero
import Qpu.General.Iso.gum_rectangular
import Qpu.General.Iso.ip_disclosure_complete
import Qpu.General.Iso.isni_orcid_space_and_check
import Qpu.General.Iso.language_codes
import Qpu.General.Iso.lifecycle_processes_states
import Qpu.General.Iso.message_identifier
import Qpu.General.Iso.not_before
import Qpu.General.Iso.octet_bits_card
import Qpu.General.Iso.openchain_audit_conserved
import Qpu.General.Iso.quality_characteristics
import Qpu.General.Iso.quality_clauses
import Qpu.General.Iso.rsa_verifies
import Qpu.General.Iso.rusp_quality_verdicts
import Qpu.General.Iso.security_controls
import Qpu.General.Iso.smart_contract_transitions
import Qpu.General.Iso.spdx_expression_valid
import Qpu.General.Iso.swid_asset_tags
import Qpu.General.Iso.test_suite_nonempty
import Qpu.General.Iso.token_identifier
import Qpu.General.Iso.traceable_chain
import Qpu.General.Iso.tuning_octaves
import Qpu.General.Iso.validity_meet
import Qpu.General.Iso.vocabulary_whole
import Qpu.General.Lattice.measurement
import Qpu.General.Lattice.quantum
import Qpu.General.Movie.carries
import Qpu.General.Sha2
import Qpu.General.Textbook.textbook_chain_links_by_output
import Qpu.General.Textbook.textbook_ml_dsa_fips_204
import Qpu.General.Textbook.textbook_sha256_fips_180_4
import Qpu.Physics.PhysicalConstant.uncertainty
import Qpu.Processing.QuantumGate.two
import Qpu.Processing.Verify.MlKem.of

namespace Iso

/-- Every standard the tree names, with its witness when it has one. -/
def standards : List Standard :=
  [ ⟨"ISO/IEC 4879:2024", some ``vocabulary_whole⟩
  , ⟨"ISO 80000-10", some ``atomic_nucleon_states⟩
  , ⟨"ISO 80000-5:2019", some ``entropy_vacuum_log_zero⟩
  , ⟨"IEC 80000-13:2008", some ``octet_bits_card⟩
  , ⟨"ISO/IEC 9834-8", some ``Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed⟩
  , ⟨"ISO 22739:2024", some ``dlt_digest_space⟩
  , ⟨"ISO 23257:2022", some ``dlt_architecture_layers⟩
  , ⟨"ISO/TR 23455:2019", some ``smart_contract_transitions⟩
  , ⟨"ISO 24165", some ``token_identifier⟩
  , ⟨"ISO 20022", some ``message_identifier⟩
  , ⟨"ISO 4217", some ``currency_codes⟩
  , ⟨"ISO 8601", some ``calendar_cycle⟩
  , ⟨"ISO 639-1", some ``language_codes⟩
  , ⟨"ISO 3166-1", some ``country_codes⟩
  , ⟨"ISO 690:2021", some ``citation_elements_states⟩
  , ⟨"ISO 26324:2025", some ``doi_registrant_length⟩
  , ⟨"ISO 27729:2012", some ``isni_orcid_space_and_check⟩
  , ⟨"ISO 56005:2020", some ``ip_disclosure_complete⟩
  , ⟨"ISO/IEC 5962:2021", some ``spdx_expression_valid⟩
  , ⟨"ISO/IEC 5230:2020", some ``openchain_audit_conserved⟩
  , ⟨"ISO/IEC 19770", some ``swid_asset_tags⟩
  , ⟨"ISO 16", some ``tuning_octaves⟩
  , ⟨"ISO 9001", some ``quality_clauses⟩
  , ⟨"ISO/IEC/IEEE 12207:2026", some ``lifecycle_processes_states⟩
  , ⟨"ISO/IEC/IEEE 15289:2019", some ``document_identification_states⟩
  , ⟨"ISO/IEC/IEEE 29119-3:2021", some ``test_suite_nonempty⟩
  , ⟨"ISO/IEC/IEEE 42010:2022", some ``architecture_view_correspondences⟩
  , ⟨"ISO/IEC 25010:2023", some ``quality_characteristics⟩
  , ⟨"ISO/IEC 25051:2014", some ``rusp_quality_verdicts⟩
  , ⟨"ISO/IEC 27001:2022", some ``security_controls⟩
  -- the standards a receipt of physical evidence answers to: the digest (SHA-256 is one of 10118-3's dedicated hash-functions) and the
  -- signature (ML-DSA, a signature with appendix) that make it integral and attributable, the uncertainty its measurement carries, and the
  -- the time-stamp given by the verified quantum clock; two a third party answers for, owed as leads: the laboratory's calibration and the
  -- body that attests it
  , ⟨"ISO/IEC 10118-3:2018", some ``textbook_sha256_fips_180_4⟩
  , ⟨"ISO/IEC 14888-1:2008", some ``textbook_ml_dsa_fips_204⟩
  , ⟨"ISO/IEC 14888-2:2008", some ``rsa_verifies⟩
  , ⟨"ISO/IEC 9594-8:2020", some ``validity_meet⟩
  , ⟨"ISO/IEC 18014-1:2008", some ``not_before⟩
  , ⟨"ISO/IEC 18014-3:2009", some ``textbook_chain_links_by_output⟩
  , ⟨"ISO/IEC 17025:2017", some ``traceable_chain⟩
  , ⟨"ISO/IEC Guide 98-3:2008", some ``gum_rectangular⟩
  , ⟨"ISO/IEC 17050-1:2004", some ``declared_only_whole⟩
  , ⟨"ISO/IEC 17065:2012", none⟩ ]



end Iso
