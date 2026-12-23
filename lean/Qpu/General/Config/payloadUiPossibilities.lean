import Qpu.General.Lattice.quantum
import Qpu.General.MachineLearning.CausalInference.blocks
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.Processing.QuantumGate.X

namespace Config

def payloadUiPossibilities : List String :=
  [ "graphics.Logo", "graphics.Icon", "header", "Nav", "beforeNavLinks", "afterNavLinks", "actions"
  , "views.dashboard", "beforeDashboard", "afterDashboard", "views.account", "views.livePreview"
  , "listView", "beforeListTable", "afterListTable", "listSearchableFields", "defaultColumns", "bulkActions", "queryBuilder", "pagination"
  , "editView", "DocumentHeader", "DocumentTabs", "DocumentSidebar", "versionsDiff", "draftsAutosave", "apiInspector"
  , "tabs", "blocks", "collapsible", "row", "group", "array", "relationship", "join", "richText", "code", "json", "ui"
  , "DocumentDrawer", "ListDrawer", "CommandPalette", "Toast", "livePreviewBreakpoints", "multiTenant", "localization", "themeSwitcher" ]

-- The NIST FIPS 203, 204, 205 and X-Wing post-quantum cryptography algorithms computed live by the QPU.

end Config
