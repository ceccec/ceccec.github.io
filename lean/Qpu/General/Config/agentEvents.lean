import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.Processing.QuantumComputer.Wiring

namespace Config

def agentEvents : List (String × String) := [("pre-tool", "PreToolUse"), ("session-start", "SessionStart")]

-- The harness tools that write a file. In the tree a file changes only through the machine door's patch, and
-- nothing is written outside a repository.

end Config
