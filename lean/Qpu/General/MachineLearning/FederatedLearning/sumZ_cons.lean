import Qpu.General.MachineLearning.FederatedLearning.sumZ

namespace Qpu.Federated

theorem sumZ_cons (x : Int) (xs : List Int) : sumZ (x :: xs) = x + sumZ xs := rfl

end Qpu.Federated
