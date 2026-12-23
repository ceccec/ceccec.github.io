import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.Nist.cnsa2Aes256GroverBits
import Qpu.General.Nist.cnsa2Aes256Iv
import Qpu.General.Nist.cnsa2Aes256Key
import Qpu.General.Nist.cnsa2Aes256Tag
import Qpu.General.Nist.cnsa2ClayLayers
import Qpu.General.Nist.cnsa2ContextMax
import Qpu.General.Nist.cnsa2DoubleTorusOctants
import Qpu.General.Nist.cnsa2MinSlaHours
import Qpu.General.Nist.cnsa2MlDsa87Pk
import Qpu.General.Nist.cnsa2MlDsa87Sig
import Qpu.General.Nist.cnsa2MlKem1024Ct
import Qpu.General.Nist.cnsa2MlKem1024Pk
import Qpu.General.Nist.cnsa2MlKem1024Ss
import Qpu.General.Nist.cnsa2Sha384Bytes
import Qpu.General.Nist.cnsa2Sha512Bytes
import Qpu.General.Nist.cnsa2SlhDsa256Pk
import Qpu.General.Nist.cnsa3CoinFaces
import Qpu.General.Nist.cnsa3CoinQubits
import Qpu.General.Nist.cnsa3GroverFloorBits
import Qpu.General.Nist.cnsa3KeyBits
import Qpu.General.Nist.cnsa3ResidualCnsa2Vulns
import Qpu.General.Nist.cnsa3SpongeCapacityBits
import Qpu.General.Nist.cnsa3StatefulCounters
import Qpu.General.Nist.fips140_3AptWindow
import Qpu.General.Nist.fips140_3DrbgReseedLimit
import Qpu.General.Nist.installedPluginSuiteCount
import Qpu.General.Nist.nistAcvpCrossModePairs
import Qpu.General.Nist.nistAcvpPinnedFiles
import Qpu.General.Nist.nistApprovedHashesCount
import Qpu.General.Nist.nistApprovedHashesPinned
import Qpu.General.Nist.nistHmacSuitesPinned
import Qpu.General.Nist.sitemapShardCount
import Qpu.General.Nist.sitemapUrlsPerShard

/-! Measurement only: the length every NIST and CODATA register decides, read from the kernel so the
reflection theorems can pin them instead of an identity that would hold of any number at all. -/

open Nist in
#eval ([pillars.length, topics.length, educationPrograms.length, laboratories.length,
  majorPrograms.length, publicDataFamilies.length, crossVerifyDomains.length, registries.length,
  audiences.length, siteHosts.length, uuidnaMirrors.length, globalRegions.length,
  globalCyberFrameworks.length, cipmRmos.length, globalNmis.length, complianceGoals.length,
  cnsa2SelfAuditCases.length, cnsa2SpecHazards.length, cnsa2ApprovedAlgorithms.length,
  cnsa2DisclosureAgencies.length, cnsa3CoinPatches.length, fips140_3SecurityAreas.length,
  fips140_3FsmStates.length, fips140_3Roles.length, fips140_3NvBackends.length,
  fips140_3CastAlgorithms.length, fips140_3PctAlgorithms.length, labDisciplines.length,
  fullSitePaths.length, fullSiteHosts.length, codataSitePaths.length, codataSiteHosts.length,
  codataWpTypes.length, codataSitemapShards.length] : List Nat)
#eval (PhysicalConstant.sections.length)
open Nist in
#eval ([cnsa2MlKem1024Pk, cnsa2MlKem1024Ct, cnsa2MlKem1024Ss, cnsa2MlDsa87Pk, cnsa2MlDsa87Sig,
  cnsa2ContextMax, cnsa2SlhDsa256Pk, cnsa2Aes256Key, cnsa2Aes256Iv, cnsa2Aes256Tag,
  cnsa2Aes256GroverBits, cnsa2Sha384Bytes, cnsa2Sha512Bytes, cnsa2DoubleTorusOctants, cnsa2ClayLayers,
  cnsa2MinSlaHours, cnsa3KeyBits, cnsa3GroverFloorBits, cnsa3SpongeCapacityBits, cnsa3CoinQubits,
  cnsa3CoinFaces, cnsa3StatefulCounters, cnsa3ResidualCnsa2Vulns, nistApprovedHashesCount,
  nistApprovedHashesPinned, nistHmacSuitesPinned, nistAcvpPinnedFiles, nistAcvpCrossModePairs,
  fips140_3AptWindow, fips140_3DrbgReseedLimit, installedPluginSuiteCount, sitemapShardCount,
  sitemapUrlsPerShard] : List Nat)
open PhysicalConstant in
#eval ((sections.map (fun s => s.2)).eraseDups.length)
