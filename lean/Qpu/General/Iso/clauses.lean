import Qpu.Application.Qaoa.qaoaZz_le_edges
import Qpu.Application.Qaoa.qaoa_budget_per_layer
import Qpu.General.Iso.Clause
import Qpu.General.Lattice.measurement
import Qpu.General.Lattice.quantum
import Qpu.General.MachineLearning.ExplainableAI.fidelity
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.Program.program_returns
import Qpu.General.Textbook.textbook_grover_search
import Qpu.General.Textbook.textbook_simon
import Qpu.General.Vocabulary.hamiltonian
import Qpu.General.Vocabulary.model
import Qpu.General.Vocabulary.superposition
import Qpu.General.Vocabulary.system
import Qpu.Physics.EnergyGap.physics_all
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Laureate.space
import Qpu.Processing.Annealing.pegasus_monotone
import Qpu.Processing.Anyon.isingFusion_strict_growth
import Qpu.Processing.Qft.qftStates_growth
import Qpu.Processing.Surfacecode.surfaceCorrectable_monotone
import Qpu.Processing.Surfacecode.surfacePhysical_pos

namespace Iso

/-- Every term, with its witness. -/
def clauses : List Clause :=
  [ ⟨1, 1, "model", "model", ``Vocabulary.model_fits⟩
  , ⟨1, 2, "model parameter", "parameter", ``Vocabulary.parameter_unique⟩
  , ⟨1, 3, "machine learning", "learning", ``Qpu.Federated.byzantine_median⟩
  , ⟨1, 4, "simulator", "simulator", ``Vocabulary.basis_length⟩
  , ⟨1, 5, "program", "program", ``program_returns⟩
  , ⟨1, 6, "programming language", "language", ``Vocabulary.language_evaluates⟩
  , ⟨1, 7, "programming", "programming", ``Qpu.ProgramSynthesis.double_synth⟩
  , ⟨1, 8, "coding", "programming", ``Qpu.ProgramSynthesis.complete_sound⟩
  , ⟨1, 9, "algorithm", "algorithm", ``Advantage.rank_unrank⟩
  , ⟨2, 1, "Hilbert space", "hilbert", ``HilbertSpace.GI.mul_re⟩
  , ⟨2, 2, "operator", "operator", ``Vocabulary.operator_linear⟩
  , ⟨2, 3, "quantum physics", "physics", ``physics_all⟩
  , ⟨2, 4, "quantum, adjective", "adjective", ``JosephsonJunction.flux_quantum_definition⟩
  , ⟨2, 5, "quantum, noun", "noun", ``Vocabulary.quantum_discrete⟩
  , ⟨2, 6, "quantum system", "system", ``Vocabulary.system_dimension⟩
  , ⟨2, 7, "quantum state", "state", ``QuantumEntanglement.bell_state⟩
  , ⟨2, 8, "quantum superposition", "superposition", ``Vocabulary.superposition⟩
  , ⟨2, 9, "basis states", "basis", ``Vocabulary.basis_orthonormal⟩
  , ⟨2, 10, "quantum entanglement", "entanglement", ``QuantumEntanglement.chsh_quantum_value⟩
  , ⟨2, 11, "quantum operator", "hamiltonian", ``Vocabulary.observable_symmetric⟩
  , ⟨2, 12, "Hamiltonian", "hamiltonian", ``Vocabulary.hamiltonian_energies⟩
  , ⟨2, 13, "eigenstate", "eigenstate", ``Vocabulary.eigenstates_of_x⟩
  , ⟨2, 14, "eigenvalue", "eigenvalue", ``Vocabulary.eigenvalues_of_z⟩
  , ⟨2, 15, "eigenspace", "eigenspace", ``Vocabulary.eigenspace_of_identity⟩
  , ⟨2, 16, "quantum measurement", "measurement", ``measurement⟩
  , ⟨2, 17, "projective measurement", "projective", ``Vocabulary.projectors⟩
  , ⟨2, 18, "quantum coherence", "coherence", ``Vocabulary.coherence_interferes⟩
  , ⟨2, 19, "decoherence", "decoherence", ``Vocabulary.decoherence_loses_interference⟩
  , ⟨2, 20, "coherence time", "coherenceTime", ``Vocabulary.coherence_bounded_by_relaxation⟩
  , ⟨2, 21, "relaxation time", "relaxation", ``Vocabulary.relaxation_halves⟩
  , ⟨3, 1, "quantum information", "information", ``QuantumInformation.no_cloning⟩
  , ⟨3, 2, "quantum encoding", "encoding", ``QuantumCommunication.superdense_exact⟩
  , ⟨3, 3, "qubit", "qubit", ``Qubit.unbounded⟩
  , ⟨3, 4, "qudit", "qudit", ``Vocabulary.qudit_register⟩
  , ⟨3, 5, "physical qubit", "physicalQubit", ``Transmon.sycamore⟩
  , ⟨3, 6, "physical qudit", "physicalQudit", ``Vocabulary.physical_qudit_levels⟩
  , ⟨3, 7, "logical qubit", "logicalQubit", ``QuantumErrorCorrection.repetition_corrects⟩
  , ⟨3, 8, "logical qudit", "logicalQudit", ``Vocabulary.logical_qudit_corrects⟩
  , ⟨3, 9, "logical operator", "logicalOperator", ``Vocabulary.logical_x⟩
  , ⟨3, 10, "state fidelity", "stateFidelity", ``Vocabulary.state_fidelity⟩
  , ⟨3, 11, "fidelity", "fidelity", ``Vocabulary.fidelity_symmetric⟩
  , ⟨3, 12, "process fidelity", "processFidelity", ``Vocabulary.process_fidelity⟩
  , ⟨4, 1, "quantum information processing", "processing", ``QuantumAlgorithm.deutsch_jozsa⟩
  , ⟨4, 2, "quantum gate", "gate", ``QuantumGate.cnot⟩
  , ⟨4, 3, "unitary gate", "unitary", ``QuantumGate.h_unitary⟩
  , ⟨4, 4, "gate fidelity", "fidelity", ``Vocabulary.gate_fidelity⟩
  , ⟨4, 5, "quantum circuit", "circuit", ``QuantumCircuit.swap_routing⟩
  , ⟨4, 6, "quantum error correction", "correction", ``QuantumErrorCorrection.steane_corrects⟩
  , ⟨4, 7, "quantum error mitigation", "mitigation", ``Vocabulary.mitigation_extrapolates⟩
  , ⟨4, 8, "quantum processor", "processor", ``QuantumProcessor.connected⟩
  , ⟨4, 9, "quantum algorithm", "algorithm", ``QuantumAlgorithm.grover_search⟩
  , ⟨4, 10, "quantum computer", "computer", ``Cryostat.qubit_cold_at_ten_millikelvin⟩
  , ⟨4, 11, "quantum computing", "computing", ``QuantumAlgorithm.phase_estimation_exact⟩
  , ⟨4, 12, "fault-tolerant quantum computing", "faultTolerant", ``surfaceCorrectable_monotone⟩
  , ⟨4, 13, "circuit-based quantum computing", "circuit", ``CircuitBasedQuantumComputing.stabilizer_cnot⟩
  , ⟨4, 14, "one-way quantum computing", "oneWay", ``Vocabulary.cluster_stabilizers_commute⟩
  , ⟨4, 15, "adiabatic quantum computing", "adiabatic", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 16, "topological quantum computing", "topological", ``isingFusion_strict_growth⟩
  , ⟨4, 17, "quantum code", "code", ``QuantumErrorCorrection.steane_css⟩
  , ⟨4, 18, "quantum coding", "codingThreshold", ``Vocabulary.coding_threshold⟩
  , ⟨4, 19, "quantum coding", "codingCorrected", ``Qpu.Verify.Correct.steane_corrects_one⟩
  , ⟨4, 20, "quantum coding", "codingDevice", ``surfacePhysical_pos⟩
  , ⟨4, 21, "quantum programming", "programming", ``QuantumCircuit.routed_depth⟩
  , ⟨4, 22, "quantum simulator", "simulator", ``qftStates_growth⟩
  , ⟨4, 23, "quantum simulator", "simulatorModel", ``Vocabulary.system_dimension⟩
  , ⟨4, 24, "digital quantum simulator", "digital", ``QuantumGate.t_gate⟩
  , ⟨4, 25, "analogue quantum simulator", "analogue", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 26, "circuit-based quantum computer", "circuitComputer", ``QuantumProcessor.Layers.layers_four⟩
  , ⟨4, 27, "one-way quantum computer", "oneWay", ``Vocabulary.cluster_stabilizers_commute⟩
  , ⟨4, 28, "adiabatic quantum computer", "adiabatic", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 29, "quantum memory", "memory", ``Qpu.Verify.Correct.repetition_corrects_clean⟩
  , ⟨4, 30, "simulator", "classicalSimulator", ``Vocabulary.basis_length⟩
  , ⟨4, 31, "quantum annealer", "annealer", ``pegasus_monotone⟩
  , ⟨4, 32, "coupler", "coupler", ``Coupler.willow⟩
  , ⟨5, 1, "quantum simulation", "simulation", ``Advantage.two_pow_le_space⟩
  , ⟨5, 2, "quantum machine learning", "learning", ``qaoa_budget_per_layer⟩
  , ⟨5, 3, "sampling algorithm", "sampling", ``Vocabulary.basis_length⟩
  , ⟨5, 4, "optimization", "optimization", ``qaoaZz_le_edges⟩
  , ⟨5, 5, "linear systems solving", "linear", ``Vocabulary.linear_system_solved⟩
  , ⟨5, 6, "search algorithm", "search", ``textbook_grover_search⟩
  , ⟨5, 7, "hidden subgroup", "hidden", ``textbook_simon⟩
  , ⟨5, 8, "boson sampling", "boson", ``Vocabulary.bosons_bunch⟩
  , ⟨6, 1, "quantum communication", "communication", ``QuantumCommunication.teleport_exact⟩
  , ⟨6, 2, "quantum cryptography", "cryptography", ``Vocabulary.key_sifting⟩
  , ⟨6, 3, "quantum sensor", "sensor", ``Vocabulary.sensing_gain⟩
  , ⟨6, 4, "quantum sensing", "sensor", ``Vocabulary.sensing_gain⟩ ]




end Iso
