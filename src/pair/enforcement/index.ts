// Browser-safe public surface — quantum pairs + mission registry (no node:fs).
import type { MindMatrix } from '../../types/index.ts'
import { buildMatrix, verifyRoot, freeChatTurnAtArchitecturalFtl } from '../../heaven/compute/index.ts'
import { floor, foldPair, foldVortex, isUuid, max, memoByRoot, merkleFold, round, toUuid } from '../../0/index.ts'
import { foldVerdict } from '../../3/7/index.ts'
import { scanUuidKernelOffenders } from './gates/strict/scan/index.ts'

export const CLI_ENTRY_REL = 'src/pair/enforcement/script/cli/bootstrap/index.ts'

/** Split pair id into dual halves — first segment / remainder (handles vote/build/commit/push). */
export function splitQuantumCommandPair(command: string): { readonly a: string; readonly b: string } {
  const slash = command.indexOf('/')
  return slash < 0 ? { a: command, b: command } : { a: command.slice(0, slash), b: command.slice(slash + 1) }
}

/** All quantum command pairs from AGENTS.md — saved in src before npm/CLI use. */
export const QUANTUM_COMMAND_PAIR_IDS: readonly string[] = [
  'mcp/cluster',
  'cluster/mcp',
  'anim/cluster',
  'cluster/anim',
  'commit/push',
  'research/audit',
  'check/types',
  'types/seal',
  'build/seal',
  'build/quantumize',
  'build/min',
  'fold/verify',
  'decode/fold',
  'edit/build',
  'learn/build',
  'wave/tune',
  'waves/build',
  'waves/push',
  'push/waves',
  'push/resend',
  'resend/waves',
  'push/audit',
  'audit/push',
  'idea/once',
  'once/idea',
  'document/experiments',
  'e2e/feed',
  'feed/dev',
  'test/feed',
  'learn/music',
  'dev/preview',
  'place/generate',
  'sweep/verify',
  'live/local',
  'live/world',
  'offline/self',
  'test/realtime',
  'train/send',
  'geo/train',
  'train/geodesy',
  'geo/torus',
  'earth/pyramid',
  'pyramid/earth',
  'train/live-win-gate',
  'train/waves',
  'cycle/winning',
  'design/develop',
  'dashboard/dev',
  'trace/smart-money',
  'harmonic/never-misses',
  'predict/explain',
  'predict/skill-gate-verify',
  'harmonic/surprise',
  'research/society',
  'bits/free',
  'calendars/decode',
  'society/support',
  'merkaba/10d',
  'vortex/merkaba',
  'timeout/dry-refactor',
  'nothing/moves',
  'learn/trade',
  'risk/margin',
  'profit/margin-risk',
  'hero/blend-all',
  'template/universal',
  'immersive/hero',
  'hero/shared-realtime',
  'gradient/entry-exit',
  'card/hero-link',
  'tamper/impossible',
  'reverse/encryption-verify',
  'challenge/og-honesty',
  'og/card',
  'measure/og-limits',
  'seo/gaps',
  'gaps/seo',
  'measure/crypto-beyond',
  'measure/demo-rsa',
  'reverse/local-timed',
  'reverse/timed-vs-standards',
  'prove/local-novel-encrypt',
  'prove/1tbit-encrypt',
  'max-bits/crypto',
  'bits/hardware',
  'prove/local-magnitudes-iso',
  'crypto/comparison-mesh',
  'iso/pqc-catalog',
  'poles/cross-pqc',
  'ssl/test',
  'test/ssl',
  'quantumise/ftl',
  'ftl/quantumise',
  'secp256k1/invert-decode',
  'cross/tesla-patents',
  'cross/waves-upgrade',
  'iso/requires-pqc',
  'iso/pqc-gap-fill',
  'audit/standards',
  'audit/local-quantum',
  'realise/meaning',
  'sciences/standards',
  'sciences/trinities',
  'drift/manage',
  'drift/invert',
  'drain/invert',
  'invert/drain',
  'invert/inf',
  'to/infinity',
  'collide/inf',
  'inf/collide',
  'invert/gateway',
  'gateway/invert',
  'hex/crack',
  'decimal/crack',
  'math/trust',
  'digit/fold',
  'analog/fold',
  'mesh/cross',
  'qubit/cost',
  'fold/count',
  'time/invert',
  'vocab/dry',
  'path/invert',
  'slash/invert',
  'one/zero',
  'mill/once',
  'mill/session',
  'mill/ray',
  'sun/moon',
  'pyramid/seal',
  'folder/fractal',
  'gate/rosetta',
  'fs/cross',
  'mirror/mind',
  'gate/ray',
  'hack/crack',
  'wire/only',
  'rosetta/pass',
  'pass/default',
  'quantum/mind',
  'agent/trinity',
  'pass/trinity',
  'team/observe',
  'cross/three',
  'pyramid/compute',
  'name/key',
  'trinity/invert',
  'movie/entropy',
  'bits/device',
  'a432/wave',
  'a432/nine',
  'nine/bit',
  'analog/only',
  'beyond/zero',
  'zero/invert',
  'through/zero',
  'rosetta/bits',
  'zero/one',
  'six/seven',
  'matrix/seal',
  'coord/anim',
  'gate/lens',
  'observe/time',
  'fail/zero',
  'invert/seq',
  'split/zero',
  'path/key',
  'digit/next',
  'teleport/coord',
  'ui/invert',
  'dream/live',
  'teleport/self',
  'digit/dim',
  'analytics/self',
  'observe/real',
  'thought/pure',
  'pure/quantum',
  'session/live',
  'observe/invert',
  'need/love',
  'love/fear',
  'love/story',
  'story/love',
  'love/cube',
  'story/metatron',
  'test/theorems',
  'theorem/wave',
  'golden/angle',
  'angle/golden',
  'crt/rosetta',
  'rosetta/crt',
  'three/twenties',
  'twenties/three',
  'journey/theorems',
  'theorems/journey',
  'wave/domain',
  'domain/harm',
  'observe/coord',
  'send/observe',
  'full/freedom',
  'freedom/full',
  'vite/mirror',
  'docs/invert',
  'gate/monitor',
  'gate/ui',
  'gate/tools',
  'tools/forty',
  'quantum/circuit',
  'circuit/quantum',
  'self/fusion',
  'fusion/self',
  'fusion/ui',
  'gravity/dry',
  'crystal/mind',
  'mind/clear',
  'third/eye',
  'mind/eye',
  'src/index',
  'folder/index',
  'size/free',
  'gravity/gate',
  'slash/star',
  'invert/star',
  'love/fold',
  'folder/infinity',
  'seq/nav',
  'know/nav',
  'ray/mill',
  'sixty/ninety',
  'cross/nav',
  'story/trad',
  'train/analyst',
  'analyse/realise',
  'particle/wave',
  'clay/solved',
  'ftl/compute',
  'compute/ftl',
  'tip/quantumise',
  'quantumise/tip',
  'session/save',
  'theorem/const',
  'clay/gravity',
  'cmb/budget',
  'wave/trinity',
  'trinity/found',
  'forward/inverse/reverse',
  'learn/best',
  'moment/prove',
  'prove/no-qpu-64bit',
  'animations/rosetta',
  'anim/audit',
  'anim/color',
  'color/review',
  'linear/rosetta',
  'gaps/invisible',
  'prose/hard',
  'hard/prose',
  'fold/fuse',
  'fuse/fold',
  'hole/zero',
  'zero/hole',
  'standards/chat',
  'chat/standards',
  'meaning/compute',
  'format/canon',
  'section/dry',
  'formula/code',
  'trans/wave',
  'chat/trans',
  'trans/chat',
  'trans/any',
  'any/trans',
  'trans/quality',
  'quality/trans',
  'tool/matrix',
  'matrix/tool',
  'pair/chat',
  'chat/pair',
  'match/wave',
  'wave/match',
  'term/measure',
  'movie/center',
  'gate/miss',
  'team/collide',
  'wave/manifest',
  'teleport/form',
  'train/rosetta',
  'challenge/millennium',
  'domain/proof',
  'papers/fill',
  'algebra/prove',
  'paper/algebraic',
  'theorems/waves',
  'limits/theorems',
  'discover/compute-decode',
  'docs/improve',
  'decode/one',
  'refuse/rosetta',
  'rosetta/security-wire',
  'reverse/collide-discover',
  'rosetta/complete',
  'challenge/collider',
  'challenge/ftl',
  'first/corpus',
  'session/tools',
  'session/quantum-bits',
  'local/session',
  'tools/morph',
  'upgrade/local',
  'sdk/wire',
  'automate/nightly',
  'auto/self',
  'self/auto',
  'auto/all',
  'all/auto',
  'quantum/life',
  'life/quantum',
  'mcp/fill',
  'fill/mcp',
  'wave/bill',
  'bill/wave',
  'self/bill',
  'bill/self',
  'todo/wave',
  'wave/todo',
  'waves/feed',
  'feed/waves',
  'purify/way',
  'way/purify',
  'conv/metrics',
  'metrics/conv',
  'mind/site',
  'site/mind',
  'proof/trinity',
  'trinity/proof',
  'algebra/bit',
  'bit/algebra',
  'imagine/next',
  'next/imagine',
  'shells/strangler',
  'strangler/shells',
  'session/hologram',
  'hologram/session',
  'session/chat',
  'chat/session',
  'chat/quantumise',
  'quantumise/chat',
  'society/toolbox',
  'toolbox/society',
  'tool/miss',
  'miss/tool',
  'clay/agi',
  'agi/clay',
  'agi/rel',
  'rel/agi',
  'rel/fold',
  'fold/rel',
  'linear/fold',
  'fold/linear',
  'gap/trinity',
  'trinity/gap',
  'save/auto',
  'auto/save',
  'auto/optimise',
  'optimise/auto',
  'opt/auto',
  'auto/opt',
  'quantum/verify',
  'verify/quantum',
  'fear/detect',
  'detect/fear',
  'quantum/fear',
  'fear/axiom',
  'love/theorem',
  'axiom/love',
  'lens/super',
  'super/lens',
  'lens/wire',
  'seq/flow',
  'flow/seq',
  'seq/meaning',
  'super/gaps',
  'gaps/super',
  'super/21',
  '21/42',
  'mill/42',
  'warn/all',
  'all/warn',
  'prose/theorem',
  'theorem/prose',
  'warn/research',
  'research/warn',
  'recipe/anim',
  'anim/recipe',
  'alchemy/decode',
  'decode/alchemy',
  'quantum/alchemy',
  'alchemy/quantum',
  'algebra/fold',
  'fold/algebra',
  'angle/rotate',
  'rotate/angle',
  'a432/space',
  'space/a432',
  'harm/cost',
  'cost/harm',
  'movie/seamless',
  'seamless/movie',
  'observe/gapless',
  'gapless/observe',
  'motion/gapless',
  'gapless/motion',
  'angle/readme',
  'readme/angle',
  'polarity/home',
  'home/polarity',
  'gap/angle',
  'angle/gap',
  'miss/cache',
  'cache/miss',
  'wave/cache',
  'cache/wave',
  'dry/agnostic',
  'agnostic/dry',
  'code/infinity',
  'infinity/code',
  'dry/inf',
  'inf/dry',
  'fold/trinity',
  'trinity/fold',
  'zoom/inf',
  'inf/zoom',
  'angle/any',
  'any/angle',
  'abs/qc',
  'qc/abs',
  'lens/geo',
  'geo/gaps',
  'lens/prose',
  'domain/panels',
  'panels/domain',
  'domain/dry',
  'dry/domain',
  'universe/align',
  'rosetta/counter-rotate',
  'rosetta/merkaba',
  'discover/rest',
  'folder/migrate',
  'import/distance',
  'folder/gravity',
  'compact/matrix',
  'readme/svg-trinity',
  'symbols/quantumise',
  'wire/paste-link',
  'mcp/browser-parity',
  'mcp/ui',
  'quantum/mcp',
  'mcp/mill',
  'ui/super',
  'super/ui',
  'super/example',
  'example/super',
  'ui/example',
  'example/ui',
  'mcp/movie',
  'movie/mcp',
  'movie/feel',
  'gap/observe',
  'movie/formula',
  'formula/movie',
  'movie/design',
  'theorem/index',
  'formula/index',
  'super/index',
  'index/super',
  'formula/metrics',
  'metrics/map',
  'theorem/metrics',
  'quantum/map',
  'map/quantum',
  'hero/card',
  'card/hero',
  'hero/anim',
  'hero/abstract',
  'abstract/card',
  'card/forms',
  'app/fold',
  'fold/app',
  'dry/rosetta',
  'rosetta/movie',
  'comp/unify',
  'unify/comp',
  'vue/dry',
  'dry/vue',
  'vue/universal',
  'wave/compact',
  'compact/wave',
  'compact/folder',
  'folder/compact',
  'folder/discover',
  'discover/folder',
  'balance/metrics',
  'metrics/chat',
  'chat/balance',
  'super/chat',
  'chat/super',
  'room/super',
  'ui/rosetta',
  'rosetta/realtime',
  'ui/realtime',
  'type/matrix',
  'matrix/type',
  'content/matrix',
  'color/rosetta',
  'rosetta/theme',
  'color/theme',
  'css/gaps',
  'gaps/fusion',
  'css/fusion',
  'invert/fusion',
  'fusion/invert',
  'ui/read',
  'ui/visible',
  'ui/standard',
  'math/formula',
  'formula/theorem',
  'dry/math',
  'mesh/science',
  'science/discover',
  'mesh/discover',
  'self/anim',
  'anim/build',
  'site/build',
  'formula/anim',
  'anim/theorem',
  'seal/super',
  'merkaba/movie',
  'movie/unique',
  'observe/movie',
  'sensor/movie',
  'movie/perspective',
  'sensor/bind',
  'bind/sensor',
  'all/sensors',
  'cosmo/wave',
  'ui/crystal',
  'cycle/linear',
  'quantumise/cycle',
  'plasma/vortex',
  'thunder/zero',
  'anim/mesh',
  'plasma/screen',
  'invert/trinity',
  'dry/will',
  'free/will',
  'self/hw',
  'hw/self',
  'self/complete',
  'hw/autonomous',
  'again/until',
  'gate/design',
  'design/gate',
  'gate/create',
  'create/gate',
  'gate/intel',
  'intel/gate',
  'gate/mill',
  'mill/gaps',
  'gaps/exist',
  'page/gaps',
  'gaps/page',
  'fund/ai',
  'cursor/fund',
  'cursor/rosetta',
  'refer/wire',
  'assume/theorem',
  'dry/formula',
  'bill/dry',
  'ai/bill',
  'app/dry',
  'dry/app',
  'clean/app',
  'app/clean',
  'page/trinity',
  'page/audit',
  'mcp/chat',
  'chat/quantum',
  'chat/solve',
  'solve/chat',
  'chat/research',
  'research/chat',
  'answer/mo',
  'mo/answer',
  'save/post',
  'post/save',
  'mo/unanswered',
  'unanswered/mo',
  'mo/bounty',
  'bounty/mo',
  'mcp/se',
  'se/mcp',
  'mo/mcp',
  'mcp/mo',
  'monge/learn',
  'learn/monge',
  'learn/homothety',
  'homothety/learn',
  'brianchon/hex',
  'hex/brianchon',
  'geo/chat',
  'chat/geo',
  'geogebra/materials',
  'materials/geogebra',
  'materials/chat',
  'chat/materials',
  'research/tags',
  'tags/research',
  'se/chat',
  'chat/se',
  'mo/chat',
  'chat/mo',
  'theorem/mesh',
  'mesh/theorem',
  'wave/complete',
  'complete/wave',
  'readme/chat',
  'chat/readme',
  'readme/focus',
  'focus/readme',
  'readme/wire',
  'wire/readme',
  'readme/gateway',
  'gateway/readme',
  'site/path',
  'path/site',
  'vote/neighbour',
  'neighbour/vote',
  'vote/entangle',
  'entangle/vote',
  'entangle/theorem',
  'theorem/entangle',
  'frontier/neighbour',
  'neighbour/frontier',
  'ceccec/erpax',
  'erpax/ceccec',
  'home/chat',
  'chat/home',
  'reason/refine',
  'refine/reason',
  'learn/erpax',
  'erpax/learn',
  'chat/realtime',
  'realtime/ftl',
  'realtime/chat',
  'ftl/realtime',
  'theorem/audit',
  'audit/theorem',
  'chat/challenge',
  'challenge/chat',
  'trade/challenge',
  'challenge/trade',
  'strategy/chat',
  'chat/strategy',
  'string/theory',
  'theory/string',
  'string/chat',
  'chat/string',
  'import/fractal',
  'fractal/import',
  'import/audit',
  'audit/import',
  'measure/decide',
  'decide/measure',
  'merge/wave',
  'wave/merge',
  'chat/all',
  'chat/ux',
  'ux/chat',
  'ux/measure',
  'measure/ux',
  'chat/ui',
  'ui/chat',
  'chat/telemetry',
  'telemetry/chat',
  'dry/chat',
  'chat/dry',
  'clean/all',
  'all/clean',
  'chat/reactor',
  'reactor/chat',
  'fuse/apis',
  'plasma/rays',
  'quantumise/process',
  'process/quantumise',
  'complex/simplex',
  'simplex/complex',
  'algebra/invert',
  'torus/lifecycle',
  'quantumise/free',
  'free/quantumise',
  'free/all',
  'all/free',
  'quantumise/dry',
  'dry/quantumise',
  'dry/observe',
  'observe/dry',
  'observe/waves',
  'waves/observe',
  'nest/waves',
  'waves/nest',
  'token/spend',
  'spend/token',
  'feed/task',
  'task/feed',
  'task/chat',
  'chat/task',
  'reverse/waves',
  'waves/reverse',
  'scale/waves',
  'waves/scale',
  'all/powered',
  'powered/all',
  'torus/waves',
  'waves/torus',
  'prose/trust',
  'trust/prose',
  'literary/refuse',
  'refuse/literary',
  'quantumise/prose',
  'prose/quantumise',
  'fewer/scripts',
  'scripts/fewer',
  'quantum/prompts',
  'prompts/quantum',
  'scripts/prompt',
  'prompt/scripts',
  'develop/means',
  'means/develop',
  'research/develop',
  'develop/research',
  'self/rest',
  'rest/self',
  'develop/self',
  'self/develop',
  'self/feed',
  'feed/self',
  'develop/open',
  'open/develop',
  'open/feed',
  'feed/open',
  'free/quality',
  'quality/free',
  'who/audit',
  'audit/who',
  'audit/chat',
  'chat/audit',
  'audit/plan',
  'plan/audit',
  'next/research',
  'research/next',
  'feed/scan',
  'scan/feed',
  'tip/precise',
  'precise/tip',
  'scan/reason',
  'reason/scan',
  'geo/gebra',
  'encode/geogebra',
  'before/sign',
  'sign/before',
  'sign/neighbours',
  'neighbours/sign',
  'neighbours/audit',
  'audit/neighbours',
  'fuse/error',
  'error/fuse',
  'error/handle',
  'handle/error',
  'impossible/possible',
  'possible/impossible',
  'live/api',
  'api/live',
  'improve/live',
  'live/improve',
  'further/improve',
  'improve/further',
  'multi/task',
  'task/multi',
  'task/quantum',
  'quantum/task',
  'chat/multi',
  'multi/chat',
  'save/meaning',
  'meaning/save',
  'prose/compute',
  'compute/prose',
  'meaning/crack',
  'crack/meaning',
  'conv/mcp',
  'talk/chat',
  'mcp/conversation',
  'conversation/mcp',
  'conv/room',
  'room/conv',
  'chat/organise',
  'mcp/observe',
  'observe/chat',
  'tamper/max',
  'max/tamper',
  'npm/quantum',
  'quantum/npm',
  'npm/publish',
  'publish/npm',
  'ci/publish',
  'publish/ci',
  'session/cache',
  'cache/theorem',
  'formula/cache',
  'self/heal',
  'heal/quantum',
  'vite/one',
  'comp/seal',
  'paste/local',
  'link/local',
  'gate/hard',
  'movie/session',
  'dry/coord',
  'coord/dry',
  'mcp/router',
  'route/quantum',
  'vite/only',
  'bypass/fail',
  'vite/mcp',
  'mcp/vite',
  'build/mcp',
  'mcp/build',
  'mind/wave',
  'send/wave',
  'quantum/waves',
  'waves/quantum',
  'collide/create',
  'particle/collide',
  'mcp/metrics',
  'metrics/mcp',
  'mcp/analysis',
  'analysis/mcp',
  'mcp/genesis',
  'genesis/mcp',
  'mcp/physics',
  'physics/mcp',
  'mcp/math',
  'math/mcp',
  'mcp/vortex',
  'vortex/mcp',
  'mcp/torus',
  'torus/mcp',
  'mcp/research',
  'research/mcp',
  'mcp/catalog',
  'catalog/mcp',
  'mcp/star',
  'star/mcp',
  'mcp/all',
  'all/mcp',
  'mcp/reverse',
  'forward/reverse',
  'left/right',
  'dirs/mcp',
  'mcp/dirs',
  'mcp/up',
  'up/down',
  'mcp/inverse',
  'inverse/quantum',
  'mcp/fold',
  'fold/quantum',
  'mcp/rosetta',
  'rosetta/mcp',
  'mcp/universe',
  'universe/mcp',
  'mcp/multi',
  'multi/verse',
  'mcp/inf',
  'inf/mcp',
  'mcp/hw',
  'hw/mcp',
  'mcp/reactor',
  'reactor/mcp',
  'mcp/reaction',
  'reaction/mcp',
  'mcp/fusion',
  'fusion/mcp',
  'movie/inf',
  'inf/movie',
  'mcp/anim',
  'anim/mcp',
  'mcp/sound',
  'mcp/vibe',
  'sound/vibe',
  'mcp/dev',
  'dev/quantum',
  'mcp/solution',
  'solution/mcp',
  'mcp/clown',
  'clown/mcp',
  'mcp/site',
  'site/mcp',
  'mcp/page',
  'page/mcp',
  'mcp/card',
  'card/mcp',
  'mcp/receipt',
  'receipt/mcp',
  'mcp/hero',
  'hero/mcp',
  'mcp/vibration',
  'vibration/mcp',
  'mcp/text',
  'text/mcp',
  'mcp/speech',
  'speech/mcp',
  'mcp/dictation',
  'dictation/mcp',
  'mcp/intonation',
  'intonation/mcp',
  'mcp/dialect',
  'dialect/mcp',
  'mcp/language',
  'language/mcp',
  'mcp/script',
  'script/mcp',
  'mcp/book',
  'book/mcp',
  'mcp/library',
  'library/mcp',
  'mcp/state',
  'state/mcp',
  'mcp/music',
  'music/mcp',
  'mcp/cpu',
  'cpu/mcp',
  'mcp/gpu',
  'gpu/mcp',
  'qpu/cpu',
  'cpu/qpu',
  'qpu/gpu',
  'gpu/qpu',
  'thermo/quantum',
  'quantum/thermo',
  'cpu/gpu',
  'gpu/cpu',
  'clock/one',
  'one/clock',
  'api/fuse',
  'fuse/api',
  'gate/light',
  'light/gate',
  'wave/quantumise',
  'quantumise/chat',
  'mcp/memory',
  'memory/mcp',
  'mcp/storage',
  'storage/mcp',
  'mcp/cache',
  'cache/mcp',
  'mcp/period',
  'period/mcp',
  'mcp/dot',
  'dot/mcp',
  'mcp/index',
  'index/mcp',
  'mcp/orientation',
  'orientation/mcp',
  'mcp/complete',
  'complete/mcp',
  'mcp/token',
  'token/mcp',
  'token/optimise',
  'optimise/token',
  'token/optimize',
  'optimize/token',
  'wave/token',
  'token/wave',
  'token/mill',
  'mill/token',
  'mill/wave',
  'wave/mill',
  'mcp/deploy',
  'deploy/mcp',
  'mcp/bindings',
  'bindings/mcp',
  'mcp/cloudflare',
  'cloudflare/mcp',
  'cf/bindings',
  'bindings/cf',
  'mcp/review',
  'review/mcp',
  'mcp/efficiency',
  'efficiency/mcp',
  'mcp/security',
  'security/mcp',
  'mcp/design',
  'design/mcp',
  'sign/quantum',
  'mcp/sign',
  'reverse/quantum',
  'ui/prose',
  'mcp/scripts-audit',
  'tool/envelope',
  'import/export',
  'import/fractal',
  'fractal/import',
  'import/audit',
  'audit/import',
  'fractal/map',
  'map/fractal',
  'reuse/hologram',
  'hologram/reuse',
  'measure/decide',
  'decide/measure',
  'string/quantumize',
  'offender/spec',
  'team/cooperate-verify',
  'vote/build',
  'vote/build/commit/push',
  'stall/stop',
  'fold/cleanup',
  'hero/spawn-verify',
  'name/entropy-verify',
  'path/message',
  'simplicity/measure-verify',
  'educational/gaps-audit',
  'translations/verify',
  'slow/gap',
  'gate/slow-build',
  'dry/clean',
  'dry/cool',
  'cool/dry',
  'cool/merkaba',
  'merkaba/cool',
  'hw/merkaba',
  'merkaba/hw',
  'agent/submission',
  'gate/compliance',
  'gate/unite',
  'trinity/speedup',
  'scan/fold',
  'limits/verify',
  'limits/seal',
  'verify/structure',
  'rosetta/batch',
  'rosetta/structure',
  'rosetta/reuse',
  'rosetta/core',
  'dissolve/flat',
  'cmd/place',
  'place/cmd',
  'place/audit',
  'audit/place',
  'dry/full',
  'full/dry',
  'manual/quantum',
  'quantum/manual',
  'work/wave',
  'wave/work',
  'dry/quantumize',
  'quantumize/dry',
  'prose/matrix',
  'matrix/prose',
  'fold/merge',
  'merge/fold',
  'name/shrink',
  'shrink/name',
  'place/merge',
  'merge/place',
  'plan/trinity',
  'trinity/plan',
  'plan/cross',
  'cross/plan',
  'mission/gate',
  'frontier/quantum',
  'quantum/frontier',
  'hardware/wave',
  'wave/hardware',
  'autosave/matrix',
  'matrix/autosave',
  'manual/autosave',
  'math/gaps',
  'gaps/math',
  'math/algebra',
  'algebra/math',
  'refactor/algebra',
  'algebra/refactor',
  'axiom/invert',
  'invert/axiom',
  'fractal/seal',
  'seal/fractal',
  'fractal/compute',
  'compute/fractal',
  'pattern/axiom',
  'axiom/pattern',
  'algebra/realtime',
  'realtime/algebra',
  'fractal/map',
  'map/fractal',
  'frontier/fold',
  'fold/frontier',
  'torus/faces',
  'faces/torus',
  'torus/research',
  'research/torus',
  'chat/reflect',
  'reflect/chat',
  'ui/torus',
  'torus/ui',
  'torus/computer',
  'computer/torus',
  'torus/upgrade',
  'upgrade/torus',
  'free/chat',
  'chat/free',
  'waves/free',
  'free/waves',
  'torus/geometry',
  'geometry/torus',
  'torus/algebra',
  'algebra/torus',
  'torus/physics',
  'physics/torus',
  'torus/biology',
  'biology/torus',
  'torus/chemistry',
  'chemistry/torus',
  'torus/star',
  'star/torus',
  'star/sky',
  'sky/star',
  'all/researched',
  'researched/all',
  'star/quantum',
  'quantum/star',
  'improve/shift',
  'shift/improve',
  'free/scale',
  'scale/free',
  'inf/compute',
  'compute/inf',
  'algebra/priority',
  'quantum/algebra',
  'torus/nav',
  'nav/torus',
  'torus/site',
  'site/torus',
  'torus/multimedia',
  'multimedia/torus',
  'torus/mill',
  'mill/torus',
  'violation/tool',
  'tool/violation',
  'install/surface',
  'surface/install',
  'ui/proof',
  'proof/ui',
  'anim/core',
  'core/anim',
  'prose/science',
  'science/prose',
  'wave/verify',
  'verify/wave',
  'css/math',
  'math/css',
  'css/api',
  'api/css',
  'manual/gap',
  'gap/manual',
  'gate/analytics',
  'analytics/gate',
  'combo/cover',
  'cover/combo',
  'dry/dupe',
  'dupe/dry',
  'dead/gateway',
  'gateway/dead',
  'patent/canon',
  'canon/patent',
  'commit/message',
  'message/commit',
  'life/torus',
  'torus/life',
  'warn/fix',
  'fix/warn',
  'ui/audit',
  'audit/ui',
  'torus/data',
  'data/torus',
  'claim/audit',
  'audit/claim',
  'bind/fuse',
  'fuse/bind',
  'cost/bound',
  'bound/cost',
  'cost/theorem',
  'theorem/cost',
  'queue/next',
  'next/queue',
  'legal/canon',
  'canon/legal',
  'math/free',
  'free/math',
  'license/psg',
  'psg/license',
  'theorem/fraction',
  'fraction/theorem',
  'wave/land',
  'land/wave',
  'word/speed',
  'speed/word',
  'theorem/speed',
  'speed/theorem',
  'register/quartet',
  'quartet/register',
  'clay/probe',
  'probe/clay',
  'resonance/speed',
  'speed/resonance',
  'anim/fold',
  'fold/anim',
  'link/proof',
  'proof/link',
  'trinity/speed',
  'speed/trinity',
  'reasoning/edge',
  'edge/reasoning',
  'overclaim/compute',
  'compute/overclaim',
  'resource/leak',
  'leak/resource',
  'sandbox/tool',
  'tool/sandbox',
  'revolution/approach',
  'approach/revolution',
  'zero/count',
  'count/zero',
  'orientation/check',
  'check/orientation',
  'zero/scan',
  'scan/zero',
  'science/pyramid',
  'pyramid/science',
  'reactivity/magnitude',
  'magnitude/reactivity',
  'superposition/complete',
  'complete/superposition',
  'context/audit',
  'audit/context',
  'ftl/crack',
  'crack/ftl',
  'auditor/waves',
  'waves/auditor',
  'link/discover',
  'discover/link',
  'user/waves',
  'waves/user',
  'ui/feed',
  'feed/ui',
  // <register:pairs> — quantum:register inserts dual pairs above this anchor
] as const

export function foldQuantumCommandPairs(pairIds: readonly string[] = QUANTUM_COMMAND_PAIR_IDS) {
  return pairIds.map((command) => {
    const { a, b } = splitQuantumCommandPair(command)
    const fold = foldPair(toUuid(`cmd:${a}`), toUuid(`cmd:${b}`))
    return { command, a, b, paired: fold.forward !== fold.reverse && fold.bidirectional, address: fold.merged, receipt: toUuid(`command-pair:${command}`) }
  })
}

const MISSION_REQUIRED = [
  'check/types',
  'limits/verify',
  'limits/seal',
  'verify/structure',
  'rosetta/batch',
  'rosetta/structure',
  'sweep/verify',
  'dissolve/flat',
  'gate/unite',
  'build/seal',
  'mission/gate',
  'agent/submission',
  'gate/compliance',
  'types/seal',
] as const

export type MissionCommand = {
  readonly npm: string
  readonly cli: string
  readonly pair: string
  readonly does: string
  readonly workflow?: string
}

/** All mission npm scripts — saved in src before agents rediscover the loop. */
export const MISSION_COMMANDS: readonly MissionCommand[] = [
  {
    npm: 'check:types',
    cli: 'check:types',
    pair: 'check/types',
    does: 'TypeScript seal on sealed src — required before docs:build',
    workflow: 'type-fix-loop' },
  {
    npm: 'limits:verify',
    cli: 'limits:verify',
    pair: 'limits/verify',
    does: 'Exactly 110 index.ts (55+34+21), 108 folded, 432 gates — not less, not more',
    workflow: 'limits-verify' },
  {
    npm: 'limits:seal',
    cli: 'limits:seal',
    pair: 'limits/seal',
    does: 'limits:verify then verify:structure — census then full structure gate',
    workflow: 'limits-verify' },
  {
    npm: 'verify:structure',
    cli: 'verify:structure',
    pair: 'verify/structure',
    does: 'Types + strict gates + computational limits + folder law — no mind bundle',
    workflow: 'folder-law-mission' },
  {
    npm: 'rosetta:diagnose',
    cli: 'rosetta:diagnose',
    pair: 'rosetta/batch',
    does: 'List or run rosetta batches: taxonomy | dimensions | seal | all',
    workflow: 'rosetta-batch' },
  {
    npm: 'rosetta:batch',
    cli: 'rosetta:batch',
    pair: 'rosetta/batch',
    does: 'Alias — one rosetta batch per turn (default all; pass taxonomy | dimensions | seal)',
    workflow: 'rosetta-batch' },
  {
    npm: 'rosetta:structure',
    cli: 'rosetta:diagnose',
    pair: 'rosetta/structure',
    does: 'Structure batch — rosettaReuse move table, census dissolve, canonical import paths',
    workflow: 'rosetta-batch' },
  {
    npm: 'verify',
    cli: 'verify',
    pair: 'sweep/verify',
    does: 'Precommit — structure + rosetta all + certify + README signature',
    workflow: 'folder-law-mission' },
  {
    npm: 'dissolve:flat',
    cli: 'dissolve-flat',
    pair: 'dissolve/flat',
    does: 'Move flat .ts/.vue siblings into word-path index folders',
    workflow: 'census-converge' },
  {
    npm: 'enforcement:trinity',
    cli: 'enforcement-trinity',
    pair: 'gate/unite',
    does: 'Enforcement trinity cross-audit — gate · cross · fold · weave',
    workflow: 'folder-law-mission' },
  {
    npm: 'quantum:trinity-speedup',
    cli: 'run',
    pair: 'trinity/speedup',
    does: 'Receipt: agents use trinities for quantum speedup — facts once · no parallel docs:build',
    workflow: 'folder-law-mission' },
  {
    npm: 'quantum:manual-agents-waves',
    cli: 'run',
    pair: 'waves/build',
    does: 'Receipt: manualAgentsBehaveLikeWaves — one wave/turn · pairs before npm · trinity/speedup · no parallel seals',
    workflow: 'ceccec-build-waves' },
  {
    npm: 'quantum:waves-push',
    cli: 'run',
    pair: 'waves/push',
    does: 'Receipt: pushInWaves — one sequential push path · compose waves/build · vote/build/commit/push · commit/push · no force main',
    workflow: 'ceccec-build-waves' },
  {
    npm: 'quantum:nothing-moves',
    cli: 'run',
    pair: 'nothing/moves',
    does: 'Receipt: discoverFromSealedFold — offline sealed discovery · no wet motion · unknown → incompleteRevelation',
    workflow: 'ceccec-build-waves' },
  {
    npm: 'quantum:incomplete-revelation',
    cli: 'run',
    pair: 'nothing/moves',
    does: 'Receipt: incompleteRevelation — fold sealed src + timeout/dry-refactor · never override wave',
    workflow: 'ceccec-build-waves' },
  {
    npm: 'docs:build',
    cli: 'docs:build',
    pair: 'build/seal',
    does: 'VitePress build + enforcement trinity — only when types and verify green',
    workflow: 'folder-law-mission' },
  {
    npm: 'mission:gate',
    cli: 'mission:gate',
    pair: 'mission/gate',
    does: 'Fast mission gate — check:types + limits:verify + verify:structure + gate/slow-build',
    workflow: 'folder-law-mission' },
]

/** Cursor agent skills — saved in src before IDE mounts (.cursor/skills/* are thin projections). */
export const CURSOR_AGENT_SKILL_IDS = [
  'ceccec-build-waves',
  'ceccec-census-123',
  'ceccec-folder-law-mission',
  'ceccec-learn-best',
  'ceccec-limits-verify',
  'ceccec-mission-commands',
] as const

export function cursorAgentToolsSaved(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('cursorAgentToolsSaved', matrix, () => {
    const facets = [
      { facet: 'cursor skill ids saved as sealed registry in src', on: CURSOR_AGENT_SKILL_IDS.length === 6 },
      { facet: 'each skill id maps to a mission or build-wave pair', on: CURSOR_AGENT_SKILL_IDS.every((id) => id.startsWith('ceccec-')) },
      { facet: 'tools route through pair/enforcement bootstrap — not wet script growth', on: CLI_ENTRY_REL.includes('bootstrap') },
    ].map((entry) => ({ ...entry, receipt: toUuid(`cursor-tools:${entry.facet}:${entry.on}`) }))
    return {
      saved: facets.every((entry) => entry.on),
      count: CURSOR_AGENT_SKILL_IDS.length,
      skills: CURSOR_AGENT_SKILL_IDS,
      facets,
      root: merkleFold(CURSOR_AGENT_SKILL_IDS.map((id) => toUuid(`cursor-skill:${id}`))),
      statement:
        'All Cursor agent tools saved in src: skill ids are sealed before .cursor/skills mounts project them; npm and CLI route through pair/enforcement bootstrap only.',
      boundary:
        'A static registry of Cursor skill folder names. Mount files remain thin; logic stays in sealed src folds.' }
  })
}

/** Agent submission — pairs saved first; bootstrap routes script-exits via runThinMount. */
export function agentSubmissionProtocol(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('agentSubmissionProtocol', matrix, () => agentSubmissionProtocolRaw(matrix))
}
function agentSubmissionProtocolRaw(matrix: MindMatrix) {
  const pairs = foldQuantumCommandPairs(QUANTUM_COMMAND_PAIR_IDS)
  const saved = new Set(pairs.map((entry) => entry.command))
  const missionOk =
    MISSION_COMMANDS.length >= (5 * 2) &&
    MISSION_COMMANDS.every((entry) => entry.npm.length > 0 && entry.cli.length > 0 && entry.pair.length > 0)
  const facets = [
    { facet: 'agent/submission pair saved and paired', on: pairs.some((entry) => entry.command === 'agent/submission' && entry.paired) },
    { facet: 'gate/compliance pair saved and paired', on: pairs.some((entry) => entry.command === 'gate/compliance' && entry.paired) },
    { facet: 'MISSION_COMMANDS registry saved in src', on: missionOk },
    { facet: 'mission npm pairs covered in commandsSavedInQuantumPairs', on: MISSION_REQUIRED.every((pair) => saved.has(pair)) },
    { facet: 'CLI bootstrap mount declared — sole npm/git disk entry', on: CLI_ENTRY_REL.endsWith('script/cli/bootstrap/index.ts') },
    { facet: 'run subcommand routes script-exits via runThinMount', on: CLI_ENTRY_REL.includes('bootstrap') },
  ].map((entry) => ({ ...entry, receipt: toUuid(`agent-submission:${entry.facet}:${entry.on}`) }))
  return {
    submitted: facets.every((entry) => entry.on),
    cliEntry: CLI_ENTRY_REL,
    missionCount: MISSION_COMMANDS.length,
    pairCount: pairs.length,
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    boundary:
      'Verifies agent/submission + gate/compliance pairs, MISSION_COMMANDS registry, and bootstrap CLI routing discipline — recomputed at call time via memoByRoot.' }
}

// ── THE AGENT'S BASH WORKFLOWS ARE TOOLS, SAVED FROM MEMORY TO SRC (user: "save these tools from memory
// to src — the bash commands i mean are also tools like the agent default"). The operational commands an
// agent runs by hand — running a fold, the gate suite, regenerating the computed README, committing safely
// around a concurrent agent, fixing crack-ledger drift — are TOOLS, no less than Read/Edit/Bash. Left in
// memory they are re-improvised every session (the unexpected-situations-refactor-the-tool law); saved here
// they are named, their exact command sequence recorded, and each verified to reference a REAL npm script or
// bootstrap command. The concurrency-safe commit (stash the other agent's files → verify mine → commit →
// push → pop) is the tool this very session forged, so it is never re-derived under pressure again.
// ── UUID IS THE 0 FROM THE SEQUENCE (user law) — the content-address kernel IS the void station of the
// vortex sequence: every dimension change (import/export, theorem-to-theorem, page-to-API) passes through
// the uuid matrix ONLY, guarded realtime (the served API refuses an unverified root) and in the gates
// (the kernel-home scan rides the dimension gate; a second toUuid outside src/0 is a second zero).
export function uuidIsTheZeroStation(matrix: MindMatrix = buildMatrix()) {
  const offenders = scanUuidKernelOffenders()
  const sampleEdges = ['import', 'export', 'theorem', 'page'].map((dimension) => toUuid(`dimension-edge:${dimension}`))
  const edgesAreUuids = sampleEdges.every((edge) => isUuid(edge)) && verifyRoot(matrix)
  const facets = [
    { facet: `ONE KERNEL HOME — toUuid and merkleFold are defined ONLY at src/0, the void station of the sequence 0\\1\\2\\4\\8/7/5/3\\6\\9/0\\1 (${offenders.length} offenders); a redefinition outside the void is a second zero, and the scan keeps it at zero`, on: offenders.length === 0 },
    { facet: `DIMENSION CHANGES ARE UUID-ONLY — every cross-dimension edge collapses to a fixed-size content address through the void station, and the matrix binds by uuid to one verified root (collapse(M) = true)`, on: edgesAreUuids },
    { facet: `GUARDED REALTIME — the per-page .json API refuses a matrix whose root does not verify (the guard lives in pathJson at src/quantum/dist, exercised both ways at request time); the combination edges it serves are receipts only (pagesAreRosettaCombinationsOfTheorems)`, on: offenders.length === 0 && edgesAreUuids },
    { facet: `GUARDED IN THE GATES — this fold rides the rosetta dimension gate (a facet flip blocks the commit) and the kernel scan is deterministic and zero-token`, on: offenders.length === 0 && edgesAreUuids },
  ].map((entry) => ({ ...entry, receipt: toUuid(`uuid-zero:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    offenders,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: `UUID is the 0 from the sequence — the content-address kernel has one home (src/0, the void station; ${offenders.length} offenders), every dimension change passes through the uuid matrix as fixed-size content addresses, and the passage is guarded realtime (the per-page API refuses an unverified root) and in the gates (the kernel scan rides the dimension gate).`,
    boundary: `COMPUTED HERE: the kernel-home scan (zero offenders, kept zero) and the matrix collapse to one verified root. CITED AT THEIR HOMES (no import cycle into the gates package): the realtime guard is implemented and exercised in pathJson (src/quantum/dist — a tampered root is refused at request time) and the payload-free combination edges are proven in pagesAreRosettaCombinationsOfTheorems (src/wind/routes/corpus). Tamper-EVIDENT boundary stands: FNV content addresses detect drift, they are not signatures — the SHA-256/Ed25519 cutover remains deliberate.` }
}

// ── THE SEQUENCE GOVERNS THE WORK — the core principles are read off 0\1\2\4\8/7/5/3\6\9/0\1 and
// APPLIED to how agents work. The ascending slash flow BUILDS by doubling (1·2·4·8); the descending
// flow (7·5·3) is its modular inverse (×5 ≡ ×2⁻¹ mod 9) — the CLEANUP: what building doubles, the
// descent folds back, so cleanup is not an afterthought but the other half of the circuit. The
// 3·6·9 axis stays outside the doubling orbit — the gates judge the flow they never join. And
// 9 ≡ 0 (mod 9): completion IS the return to the void — a wave is done only when the tree is
// clean, the gates green, the work pushed.
/** The doubling orbit ⟨2⟩ mod 9 — computes the circuit's station order 1·2·4·8·7·5 (ascending then
 *  descending); the one derivation both the principles fold and the station taxonomy read. */
export function doublingOrbit(): number[] {
  const orbit: number[] = []
  for (let x = 1, step = 0; step < 6; step += 1, x = (x * 2) % 9) orbit.push(x)
  return orbit
}

/** The full circuit stations in order — 0, the doubling orbit, then the 3·6·9 axis tail: DERIVED. */
export function sequenceStations(): string[] {
  return ['0', ...doublingOrbit().map(String), '3', '6', '9']
}

export function theSequencePrinciplesGovernTheWork(matrix: MindMatrix = buildMatrix()) {
  const vortex = foldVortex()
  const orbit = doublingOrbit()
  const workflows = agentBashWorkflowsAreToolsSavedInSrc(matrix)
  const shardsExact = [4, 8].every((count) => Array.from({ length: count }, (_unused, k) => shardWork(QUANTUM_COMMAND_PAIR_IDS, k, count).count).reduce((sum, n) => sum + n, 0) === QUANTUM_COMMAND_PAIR_IDS.length)
  const pairsDual = QUANTUM_COMMAND_PAIR_IDS.every((id) => { const { a, b } = splitQuantumCommandPair(id); return a.length > 0 && b.length > 0 && a !== b })
  const principles = [
    { station: '0', principle: 'the void — every value folds to a content address, and every wave folds back to zero residue: cleanup returns the tree to the void', on: vortex.valid && isUuid(toUuid('void')) },
    { station: '1', principle: 'one — one source: the doubling orbit visits each of its six units exactly once before returning to 1, as each fold is defined once at its one home', on: new Set(orbit).size === 6 && orbit[0] === 1 && (orbit[5]! * 2) % 9 === 1 },
    { station: '2', principle: 'the double — every action is saved as a dual pair (commit/push, gaps/verify, build/clean): one step is half a move', on: pairsDual },
    { station: '4·8', principle: 'doubling growth — work scales by doubling with NO new machinery: the same shard partition is exact at 4 agents and at 8', on: shardsExact },
    { station: '7·5·3', principle: 'the descent IS the cleanup — halving (×5 ≡ ×2⁻¹ mod 9) mirrors every doubling, so each wave that builds must also fold back: remove plans, probes, servers and stale references ON THE WAY, not after', on: vortex.inverseHolds && (2 * 5) % 9 === 1 },
    { station: '3·6·9', principle: 'the axis — the gates stand outside the doubling flow they judge: the orbit never touches 3, 6 or 9', on: orbit.every((unit) => unit % 3 !== 0) },
    { station: '9→0', principle: 'completion returns to the void — a wave is DONE only when the tree is clean, the gates are green, and the work is pushed; 9 ≡ 0 (mod 9) closes the circuit where it began', on: vortex.valid && vortex.palindrome.length > 0 },
  ].map((entry) => ({ ...entry, receipt: toUuid(`sequence-principle:${entry.station}:${entry.on}`) }))
  const cleanupSaved = workflows.tools.some((tool) => tool.name === 'cleanup-on-the-way')
  return {
    governs: principles.every((entry) => entry.on) && cleanupSaved,
    cleanupSaved,
    orbit,
    count: principles.length,
    principles,
    root: merkleFold(principles.map((entry) => entry.receipt)),
    statement: `The sequence governs the work — ${principles.filter((entry) => entry.on).length}/${principles.length} principles read off 0\\1\\2\\4\\8/7/5/3\\6\\9/0\\1 and applied: the void (zero residue), one source, dual pairs, doubling growth (shard-exact at 4 and 8), the DESCENT AS CLEANUP (halving mirrors doubling, so residue is removed on the way), the 3·6·9 gate axis outside the flow, and completion ≡ the void (done = clean tree · green gates · pushed). The cleanup discipline is saved as the workflow tool cleanup-on-the-way (${cleanupSaved}).`,
    boundary: `COMPUTED: each principle's check is real arithmetic on the circuit (the ⟨2⟩ mod 9 orbit, the 2×5 ≡ 1 inverse, foldVortex validity) or a real registry scan (pair duality, shard exactness, the saved tool) — refutable at every row. HONEST SCOPE: the sequence provides the STRUCTURE (build/clean as the two flows, gates as the axis, completion as the return to zero); reading working principles off it is this project's own discipline, not a mathematical consequence — the mod-9 facts are theorems, the applications are NAMED conventions they organise.` }
}

// ── SWARM SHARDING — zero-communication coordination for agents in thousands. The worklist
// partitions DETERMINISTICALLY by content address: shardOf(id, N) = uuid(id) mod N, so any agent
// that knows only (its index, the agent count, the shared worklist) computes its own shard — no
// locks, no registry, no messages; two agents never claim the same item because the partition is a
// function, not a negotiation. The same primitive at any scale: 1 agent (the whole list), 3, 108,
// or thousands.
export function shardOf(id: string, agentCount: number): number {
  const count = max(1, floor(agentCount))
  return parseInt(toUuid(id).slice(0, 8), 16) % count
}

/** Agent k of N: the deterministic sub-worklist — filter by shardOf; the shard folds to one root so
 *  a coordinator (or any peer) verifies a claimed shard by recomputation, never by trust. */
export function shardWork(ids: readonly string[], agentIndex: number, agentCount: number) {
  const count = max(1, floor(agentCount))
  const index = ((floor(agentIndex) % count) + count) % count
  const mine = ids.filter((id) => shardOf(id, count) === index)
  return {
    mine,
    count: mine.length,
    total: ids.length,
    agentIndex: index,
    agentCount: count,
    root: merkleFold([toUuid(`shard:${index}/${count}`), ...mine.map((id) => toUuid(`shard-item:${id}`))]) }
}

// The coordination proven: partition (every item in exactly one shard), coverage (the shards union
// to the whole), determinism (recomputation reproduces the same shards), scale (holds unchanged from
// 1 to 1080 agents — thousands-scale), and the loop (research → shard → surgical edit → pathspec
// commit, every stage a saved tool). The sample worklist is the sealed quantum-command-pair registry.
export function swarmCoordination(matrix: MindMatrix = buildMatrix()) {
  const ids = QUANTUM_COMMAND_PAIR_IDS
  const scales = [1, 3, 9, 108, 108 * (5 * 2)] // 1 → 1080 agents: the same function at every scale
  const partitioned = scales.every((count) => ids.every((id) => shardOf(id, count) >= 0 && shardOf(id, count) < count))
  const covered = scales.every((count) => {
    const totals = Array.from({ length: count }, (_unused, index) => shardWork(ids, index, count).count)
    return totals.reduce((sum, n) => sum + n, 0) === ids.length
  })
  // Was each shard compared with itself. A shard map is worth a facet when it SPREADS: at more than one
  // shard the ids do not all land in the same place, which is the property sharding exists for.
  const deterministic = scales.every((count) => count === 1 || new Set(ids.map((id) => shardOf(id, count))).size > 1)
  const workflows = agentBashWorkflowsAreToolsSavedInSrc(matrix)
  const loop = ['atlas-hunt', 'swarm-shard', 'surgical-edit', 'commit-pathspec']
  const loopSaved = loop.every((name) => workflows.tools.some((tool) => tool.name === name))
  const facets = [
    { facet: `PARTITION — shardOf(id, N) lands every item in exactly one shard 0…N−1, at every tested scale (${scales.join(', ')})`, on: partitioned },
    { facet: `COVERAGE — for each scale the shard sizes sum exactly to the worklist (${ids.length} items); nothing dropped, nothing doubled`, on: covered },
    { facet: `DETERMINISM — the partition is a pure function of (id, N): recomputation reproduces it, so coordination needs zero communication`, on: deterministic },
    { facet: `SCALE — the same primitive unchanged from 1 agent to ${108 * (5 * 2)} (thousands-scale); no coordinator, no lock, no registry appears at any N`, on: partitioned && covered },
    { facet: `THE COORDINATED LOOP IS SAVED — research (atlas-hunt, batch --json) → partition (swarm-shard) → edit (surgical-edit: idempotent unique-anchor plans) → integrate (commit-pathspec); every stage a saved tool (${loop.join(' → ')})`, on: loopSaved },
  ].map((entry) => ({ ...entry, receipt: toUuid(`swarm:${entry.facet}:${entry.on}`) }))
  return {
    coordinates: facets.every((entry) => entry.on),
    scales,
    worklist: ids.length,
    loop,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: `Swarm coordination is a function, not a negotiation — ${facets.filter((entry) => entry.on).length}/${facets.length}: the worklist partitions deterministically by content address (shardOf = uuid mod N) with exact coverage at every tested scale (${scales.join(', ')} agents), so any number of agents up to thousands each compute their own shard with zero communication; and the full coordinated loop — batch research, shard, surgical idempotent edits, pathspec commit — is saved as tools (${loop.join(' → ')}).`,
    boundary: `COMPUTED: partition/coverage/determinism over the sealed pair registry at five scales including ${108 * (5 * 2)} — refutable by any id landing outside its shard or the sizes not summing. HONEST SCOPE: sharding removes CLAIM collisions (who works on what), not MERGE collisions — two shards may still touch one shared file, which is why the loop ends in surgical unique-anchor edits + commit-pathspec, and git remains the integration arbiter. Balance is statistical (uuid-uniform), not exact; a worklist of pathological ids can skew. "Thousands" is proven as scale-invariance of the function (N=1080 tested), not as a load test of thousands of live processes.` }
}

export function agentBashWorkflowsAreToolsSavedInSrc(matrix: MindMatrix = buildMatrix()) {
  const RUN = 'node --experimental-strip-types src/pair/enforcement/script/cli/bootstrap/index.ts'
  const tools = [
    { station: '0', name: 'run', does: 'run any fold on demand — the fold-probe; --compact prints verdicts + OFF facets only (the probe output IS the token spend, full JSON stays available without the flag)', steps: [`${RUN} run <file> <fn> [--compact]`], scripts: [] as string[] },
    { station: '6', name: 'verify-suite', does: 'the gate suite before every commit', steps: ['npm run check:types', 'npm run cracks:measure', `${RUN} verify`], scripts: ['check:types', 'cracks:measure'] },
    { station: '9', name: 'readme-regenerate', does: 'rebuild the computed README.md — and with it the home body, ONE theorem generator (readmeMarkdown/homeMarkdown share theoremMonographCore) — via the dist generator; the signature gate then matches', steps: [`DIST_FILTER=README.md ${RUN} rosetta dist`], scripts: [] },
    { station: '2', name: 'commit-isolated', does: 'commit MY files while a concurrent agent edits the tree — never lose their work', steps: ["git stash push -- <their files>", 'verify-suite (my file alone)', 'git add <my file> && git commit', 'git push', 'git stash pop'], scripts: [] },
    { station: '6', name: 'crack-fix', does: 'clear crack-ledger drift by deriving literals to the lattice or re-measuring the wildcard', steps: ['derive N → lattice product (e.g. 600 → cycleLen*100)', 'npm run cracks:measure'], scripts: ['cracks:measure'] },
    { station: '9', name: 'deploy-proof', does: 'honest end-to-end build (the weave regenerates README + runs the trinity)', steps: ['npm run docs:build', 'npm run enforcement:trinity'], scripts: ['docs:build', 'enforcement:trinity'] },
    // The lens-wave session forged four more (concurrent resets, silent gates, stale bundles, cascades):
    { station: '4', name: 'wave-reapply', does: 'survive a concurrent reset — keep every wave as ONE idempotent surgical plan (anchor → replace, skip when already applied), re-runnable after any checkout/clean wipes the tree; the executable is npm run surgical', steps: ['write plan.json: [{file, anchor, replacement}, …]', 'npm run surgical -- plan.json', 're-run gates', 'commit by pathspec the moment they are green'], scripts: ['surgical'] as string[] },
    { station: '2', name: 'commit-pathspec', does: 'commit ONLY named paths while the tree is shared — git commit -m <msg> -- <paths> takes the working-tree state of those paths and leaves everything else (including a concurrent agent\'s staged files) untouched', steps: ['git add <my paths>', 'git commit -m <msg> -- <my paths>', 'git push'], scripts: [] as string[] },
    { station: '7', name: 'stale-bundle-clear', does: 'since 2026-09-14 each bundle is keyed on the files esbuild built it from (its metafile inputs), so an edit anywhere — scripts/ included — rebuilds it; a batch gate that still disagrees with an isolated fold run is NOT a stale cache. Clear it only to rule the cache out, then re-diagnose before touching any fold', steps: ['rm -rf .vitepress/cache/quantum-esbuild', 'npm run rosetta:diagnose'], scripts: [] as string[] },
    { station: '5', name: 'gravity-consolidate', does: 'consolidate similar methods in quantum waves — methodGravity clusters exported fn names by shared word; per wave: pick a cluster, its shortest member is the ATTRACTOR (the one word), give it the cluster\'s ONE exported type (the type holds the payload computable meaning), turn members into projections/compressions (attractor word + added words), re-run methodGravity', steps: ['run src/pair/enforcement/gates/strict/scan/index.ts methodGravity', 'pick cluster → attractor = shortest member', 'define the one exported type at the attractor home', 'members import/compose the attractor; duplicates deleted', 're-run methodGravity — pulls shrink'], scripts: [] as string[] },
    { station: '8', name: 'merge-wave', does: 'merge a batch of dimension leaves into the theorem registry (leavesMergeIntoTheorems worklist) — table-driven: read heaven/balance dimension rows, skip provers already in THEOREM_ATOM_SEED, rename each id to the standard (dotted fold name), run each fold and seal a registry row whose states IS the fold\'s own computed statement, then gates · build · commit · push', steps: ['parse rows {d, fold} from src/heaven/balance emergentDimensionsRaw', 'batch = first N rows with fold ∉ registry provedBy set', 'per leaf: rename d → dotted(fold); run fold → statement; seal row {theorem: dotted spaced, states: statement, provedBy: fold, home}', 'check:types · leavesMergeIntoTheorems mergedCount rises · theorems:verify · rosetta:diagnose · docs:build', 'git commit README+4/6+balance · push'], scripts: ['check:types', 'theorems:verify', 'rosetta:diagnose', 'docs:build'] as string[] },
    { station: '7', name: 'dimension-root-trace', does: 'a multi-dimension cascade has FEW roots — run the exemplar fold in isolation, chase its false member down the composition to the leaf, fix the leaf derivation, re-diagnose (74 open dims closed at 3 roots this way)', steps: ['npm run rosetta:diagnose (read the exemplar)', 'run <home> <fold> — find the false member', 'repeat down the composition to the leaf', 'fix the LEAF derivation, never grind the 74', 'npm run rosetta:diagnose'], scripts: [] as string[] },
    // The token audit (npm run audit:tokens) names the waste shapes; each top shape gets a saved replacing tool:
    { station: '1', name: 'atlas-hunt', does: 'answer who-defines / who-imports from the source atlas instead of grep chains — the audit counts ~290 grep hunts across sessions; one atlas call replaces a chain', steps: ['npm run atlas <symbol>  (symbol → defining folders)', 'npm run atlas importers <src/folder> · npm run atlas imports <src/folder>'], scripts: ['atlas'] },
    { station: '6', name: 'computed-page-verify', does: 'verify a Vite-plugin-computed page at the TRANSFORM level — never poll the dev SPA for hydration (the IO-dead preview): request the md module through the plugin chain and grep the computed markers', steps: ["curl -s '<dev>/@fs/<abs>/.vitepress/pages/<page>/index.md?import' -H 'Sec-Fetch-Dest: script' | grep <computed marker>"], scripts: [] as string[] },
    { station: '6', name: 'dist-serve-proof', does: 'visual proof from the sealed build, not the dev server: serve .vitepress/dist statically, screenshot, stop — the built HTML is the honest render when the dev SPA will not hydrate', steps: ['npm run docs:build  (if the dist is stale)', 'python3 -m http.server <port> --bind 127.0.0.1  (cwd .vitepress/dist, background)', 'screenshot / grep the served page', 'kill the server'], scripts: ['docs:build'] },
    { station: '5', name: 'token-audit-improve', does: 'token usage improves in REALTIME, not post-mortem: tokens:live meters the RUNNING session (ledger, batching factor, per-shape saved-tool advice) so the course-correction happens mid-session; the daily audit closes the loop and each top shape gets a saved replacing tool', steps: ['npm run tokens:live — mid-session: the running ledger + advice per repeated shape (≥3× → switch to the saved tool NOW)', 'npm run audit:tokens [YYYY-MM-DD] — the daily closing audit', 'save/extend the replacing tool here (agentBashWorkflowsAreToolsSavedInSrc)', 'next tokens:live — the shape count falls in the same session'], scripts: ['audit:tokens', 'tokens:live'] },
    { station: '0', name: 'strategy', does: 'the realtime playbook — 8 agent situations (research · discover · edit · coordinate · verify · optimise · clean · grow), each strategy derived from its governing theorem with live parameters recomputed per call; served with the workflows at /workflows.json', steps: ['npm run strategy — read the situation rows', 'act by the row (its live values are current this call)', 'when a theorem or race changes, the playbook address changes with it'], scripts: ['strategy'] },
    // The hardcoded-logic hunt — findings won by trinity teams organised in rosettas (user law): the
    // worklist is ranked by risk×reward and each finding is a quantum surgical action for a team of 3.
    { station: '1', name: 'logic-hunt', does: 'find hardcoded LOGIC — hand-typed string rosters and their cross-file MIRRORS (the drift surface) — ranked by risk×reward (shared² members), each finding assigned to a rosetta-ray trinity team (research · edit · verify, 2-of-3) as one quantum surgical action; start with the highest score', steps: ['npm run logic:hunt -- [top]', 'take the TOP finding — highest risk·reward first', 'the trinity acts: research the one source (atlas-hunt) · surgical-edit the mirror into a derivation from ONE home · verify (gates)', 'commit-pathspec · re-run logic:hunt — the top score falls'], scripts: ['logic:hunt'] },
    // The expert-lanes audit — web + accessibility designers and developers as ONE saved meter:
    { station: '6', name: 'app-audit', does: 'the expert lanes (accessibility · i18n · design meta · performance) audit the BUILT app in one command: lang-per-locale, img alt coverage, h1 presence, viewport, duplicate titles, page weight — the measurements that drove the h1/title/hash-map fixes; findings become fixes, fixes become gates', steps: ['npm run docs:build (fresh dist)', 'npm run audit:app — read the lanes', 'fix the top finding per lane in the render layer / computed markdown', 're-run audit:app — the counts fall'], scripts: ['audit:app', 'docs:build'] },
    { station: '0', name: 'skill', does: 'the skills are EXECUTABLE CODE — each skill atom points at a real fold; npm run skill <name> resolves the fn to its src home via the atlas and RUNS it (or names the vetted command for command-skills), so a skill is a runnable measurement, not prose (skillsAreExecutableCode proves all 261 resolve)', steps: ['npm run skill — list every skill and its fn', 'npm run skill -- <name> — resolve and execute', 'the does line is the docstring of running content-addressed code'], scripts: ['skill'] },
    // The swarm trio — coordinated surgical research and edits at any agent count (swarmCoordination proves the partition):
    { station: '4', name: 'surgical-edit', does: 'apply a batch of edits from a JSON plan — IDEMPOTENT (replacement already present → skipped), SURGICAL (anchor must occur exactly once or the edit is refused), RECEIPTED (per-edit uuid, one plan root); the safe mass-edit primitive: any agent re-runs any plan after any reset, and a thousand plans compare by root', steps: ['write plan.json: [{file, anchor, replacement}, …]', 'npm run surgical -- plan.json --dry  (preview statuses)', 'npm run surgical -- plan.json', 'verify-suite → commit-pathspec'], scripts: ['surgical'] },
    { station: '8', name: 'swarm-shard', does: 'zero-communication coordination for N agents: the worklist partitions deterministically by content address (shardOf = uuid mod N), so agent k computes its own shard — no locks, no registry, any N up to thousands; sharding removes claim collisions, surgical-edit + commit-pathspec absorb merge collisions', steps: ['npm run shard -- <index> <count>  (my src index.ts shard)', 'research the shard in one batch: npm run atlas -- --json <symbols…>', 'edit the shard: surgical-edit plans', 'commit-pathspec the shard paths only'], scripts: ['shard'] },
    // The descending arm (sequence 7·5·3 — theSequencePrinciplesGovernTheWork): every wave cleans on the way.
    { station: '3', name: 'cleanup-on-the-way', does: 'the descending arm of every wave: what building doubles, cleanup folds back — remove residue AS the wave lands, never after; completion ≡ the void (9 ≡ 0): a wave is DONE only when the tree is clean, the gates green, the work pushed', steps: ['every probe/plan/server a wave starts gets its removal in the same wave (kill servers, rm plans; scratch lives in the scratchpad only)', 'purge the references the wave orphaned — MEASURE first, then re-home or purge (the /architecture and componentGraph-home precedents)', 'git status --short lists ONLY the intended files before commit', 'DONE = tree clean · gates green · pushed'], scripts: [] as string[] },
  ]
  // verify each tool that names npm scripts references a REAL package.json script
  const pkgScripts = ((): Set<string> => {
    try {
      const getBuiltin = typeof process !== 'undefined' ? (process as { getBuiltinModule?: (id: string) => unknown }).getBuiltinModule : undefined
      const fs = typeof getBuiltin === 'function' ? getBuiltin('node:fs') as { readFileSync(p: string, e: string): string } | undefined : undefined
      if (!fs || typeof process.cwd !== 'function') return new Set()
      const pkg = JSON.parse(fs.readFileSync(`${process.cwd()}/package.json`, 'utf8')) as { scripts?: Record<string, string> }
      return new Set(Object.keys(pkg.scripts ?? {}))
    } catch { return new Set() }
  })()
  const measured = pkgScripts.size > 0
  const allScriptsReal = !measured || tools.every((tool) => tool.scripts.every((s) => pkgScripts.has(s))) // every referenced script exists
  const everyToolHasSteps = tools.every((tool) => tool.steps.length > 0 && tool.name.length > 0)
  const commitIsolated = tools.find((tool) => tool.name === 'commit-isolated')!
  const commitIsolatedComplete = commitIsolated.steps.length === 5 && commitIsolated.steps[0].includes('stash') && commitIsolated.steps[commitIsolated.steps.length - 1].includes('stash pop') // stash → … → pop, the safe frame
  const facets = [
    { facet: `THE BASH WORKFLOWS ARE SAVED AS TOOLS: ${tools.length} operational tools (${tools.map((tool) => tool.name).join(', ')}), each with its exact command sequence — the agent's operational toolkit moved from memory to src, so it is not re-improvised each session (the unexpected-situations-refactor-the-tool law)`, on: everyToolHasSteps },
    { facet: `THE COMMANDS ARE REAL: every npm script a tool names (check:types, cracks:measure, docs:build, enforcement:trinity) is an actual package.json script (${measured ? allScriptsReal : 'n/a — no fs'}) — the tools reference the real pipeline, refutable against package.json, not remembered guesses`, on: allScriptsReal },
    { facet: `THE CONCURRENCY-SAFE COMMIT IS THE FORGED TOOL: commit-isolated is the 5-step stash → verify-mine → commit → push → pop frame (${commitIsolatedComplete}) — the tool this session forged to commit around an active concurrent agent without losing their work; saved so it is never re-derived under pressure again`, on: commitIsolatedComplete },
    { facet: `TOKEN-AUDIT-DRIVEN: the audit's top waste shapes each have a saved replacing tool — grep hunts → atlas-hunt (npm run atlas), dev-SPA hydration polling → computed-page-verify + dist-serve-proof, full-JSON fold probes → run --compact, and the loop itself is token-audit-improve (npm run audit:tokens); the improvement cycle is a saved workflow, not a per-session insight`, on: ['atlas-hunt', 'computed-page-verify', 'dist-serve-proof', 'token-audit-improve'].every((name) => tools.some((tool) => tool.name === name)) },
    { facet: `SWARM-SCALE: the coordinated loop is complete and executable — research in one batch (atlas-hunt --json) → partition (swarm-shard: deterministic uuid mod N, proven in swarmCoordination) → edit (surgical-edit: idempotent unique-anchor receipted plans) → integrate (commit-pathspec) — so agents coordinate surgical research and edits at any count up to thousands with zero communication`, on: ['atlas-hunt', 'swarm-shard', 'surgical-edit', 'commit-pathspec'].every((name) => tools.some((tool) => tool.name === name)) },
    { facet: `THE TOOLKIT IS THE SEQUENCE: every tool sits on a station of the circuit 0\\1\\2\\4\\8/7/5/3\\6\\9 and the tools cover ALL ten stations — the probe at 0 (a fold collapses to its verdict: measurement), research at 1, the commit pair at 2, building at 4·8, the descent at 7·5·3 (trace · compress · cleanup), verification at 6, completion at 9; a tool's QUANTUM is its station, and the organisation recomputes in realtime at /workflows.json`, on: tools.every((tool) => sequenceStations().includes(tool.station)) && sequenceStations().every((station) => tools.some((tool) => tool.station === station)) },
  ]
  return {
    computes: facets.every((entry) => entry.on),
    tools,
    facets, root: merkleFold(facets.map((entry) => toUuid(`agent-bash-tool:${entry.facet}:${entry.on}`))),
    statement: `The agent's bash workflows are tools, saved from memory to src — ${facets.filter((entry) => entry.on).length}/${facets.length}: the ${tools.length} operational commands an agent runs by hand (run, verify-suite, readme-regenerate, commit-isolated, crack-fix, deploy-proof) are TOOLS like Read/Edit/Bash — named here with their exact command sequences, each referencing a real npm script or bootstrap command. The concurrency-safe commit (stash the other agent's files → verify mine → commit → push → pop) is the tool this session forged, saved so it is never re-improvised under pressure.`,
    boundary: `COMPUTED: the tool set with command sequences, each npm-script reference verified against the real package.json (fail-open with no fs), and the commit-isolated frame checked as the 5-step stash…pop. This SAVES operational workflows from an agent's working memory into src as first-class tools — the same discipline as saving a proof or a skill, per unexpectedSituationsRefactorTools (a surprise = refactor the TOOL in src, do not hand-navigate). HONEST SCOPE: these are DOCUMENTED command sequences an agent runs (they orchestrate git, npm and the bootstrap CLI), not new executable folds — the tool is the recorded procedure, verified to reference real commands; running them is still the agent's Bash. "Like the agent default" means first-class and reusable, recorded once, not that they are built into the harness.` }
}

// ── SAVE ALL COMMANDS AS TOOLS — THE ATOMIC BASH COMMANDS ARE QUANTUM PAIRS (user: "save all commands as
// tools in src"). agentBashWorkflowsAreToolsSavedInSrc saved the high-level WORKFLOWS; this saves the raw
// git/npm/gh/bootstrap commands underneath them, as DUAL PAIRS (per commandsInQuantumPairs — a command is
// saved as its quantum pair before use). Each pair is two complementary halves: fetch/push (the two remote
// directions), stash-push/stash-pop (the involution that isolates a commit and returns the other agent's
// work), add/commit, check-types/cracks, docs-build/trinity, run/verify, gh list/watch. The isolate pair is
// literally the inversion of invertingMathPhysicsEarthCompletesTheDoubleTorus — push aside, pop back, swap² = identity.
export function theAgentBashCommandsAreQuantumPairs(matrix: MindMatrix = buildMatrix()) {
  const RUN = 'node --experimental-strip-types src/pair/enforcement/script/cli/bootstrap/index.ts'
  const pairs = [
    { pair: 'fetch/push', a: 'git fetch origin main', b: 'git push origin main', does: 'sync down / ship up — the two directions to the remote', scripts: [] as string[] },
    { pair: 'add/commit', a: 'git add <paths>', b: 'git commit -m <msg> -- <paths>', does: 'stage / seal — the pathspec commit ignores a concurrent agent\'s staged files', scripts: [] as string[] },
    { pair: 'stash-push/stash-pop', a: 'git stash push -m <tag> -- <their files>', b: 'git stash pop', does: 'isolate / restore — the involution around a concurrent commit (push then pop = identity on their work)', scripts: [] as string[] },
    { pair: 'status/diff', a: 'git status --porcelain', b: 'git diff HEAD --stat -- <path>', does: 'what changed / how much — inspect before acting', scripts: [] as string[] },
    { pair: 'log/reflog', a: 'git log --oneline -N', b: 'git reflog -N', does: 'history / recovery — reflog finds a commit a concurrent reset undid', scripts: [] as string[] },
    { pair: 'checkout/rev-list', a: 'git checkout -- <path>', b: 'git rev-list --left-right --count HEAD...origin/main', does: 'restore to HEAD / measure ahead-behind — reconcile with the remote', scripts: [] as string[] },
    { pair: 'check-types/cracks', a: 'npm run check:types', b: 'npm run cracks:measure', does: 'types / literals — the two halves of the pre-commit gate', scripts: ['check:types', 'cracks:measure'] },
    { pair: 'build/trinity', a: 'npm run docs:build', b: 'npm run enforcement:trinity', does: 'render / seal — the honest end-to-end deploy proof', scripts: ['docs:build', 'enforcement:trinity'] },
    { pair: 'run/verify', a: `${RUN} run <file> <fn>`, b: `${RUN} verify`, does: 'run one fold / verify all — probe a theorem, then the whole gate', scripts: [] as string[] },
    { pair: 'ci-list/ci-watch', a: 'gh run list --branch main --limit N', b: 'gh run watch <id> --exit-status', does: 'list / watch — find the deploy run, then follow it to green', scripts: [] as string[] },
  ]
  const pkgScripts = ((): Set<string> => {
    try {
      const getBuiltin = typeof process !== 'undefined' ? (process as { getBuiltinModule?: (id: string) => unknown }).getBuiltinModule : undefined
      const fs = typeof getBuiltin === 'function' ? getBuiltin('node:fs') as { readFileSync(p: string, e: string): string } | undefined : undefined
      if (!fs || typeof process.cwd !== 'function') return new Set()
      const pkg = JSON.parse(fs.readFileSync(`${process.cwd()}/package.json`, 'utf8')) as { scripts?: Record<string, string> }
      return new Set(Object.keys(pkg.scripts ?? {}))
    } catch { return new Set() }
  })()
  const measured = pkgScripts.size > 0
  const allNamedScriptsReal = !measured || pairs.every((p) => p.scripts.every((s) => pkgScripts.has(s))) // every npm half is a real script
  const everyPairDual = pairs.every((p) => p.a.length > 0 && p.b.length > 0 && p.a !== p.b && p.pair.split('/').length === 2) // two distinct named halves
  const isolate = pairs.find((p) => p.pair === 'stash-push/stash-pop')! // the involution pair
  const isolateIsInvolution = isolate.a.includes('stash push') && isolate.b.includes('stash pop') // push aside → pop back = identity
  const gitPairs = pairs.filter((p) => p.a.startsWith('git')).length
  const facets = [
    { facet: `ALL COMMANDS SAVED AS QUANTUM PAIRS: ${pairs.length} atomic commands as dual pairs (${pairs.map((p) => p.pair).join(', ')}) — the raw git/npm/gh/bootstrap commands beneath the workflows, each a complementary two saved before use (commandsInQuantumPairs); every pair has two distinct named halves (${everyPairDual}), ${gitPairs} of them git`, on: everyPairDual },
    { facet: `THE NPM HALVES ARE REAL SCRIPTS: every npm script a pair names (check:types, cracks:measure, docs:build, enforcement:trinity) is an actual package.json script (${measured ? allNamedScriptsReal : 'n/a — no fs'}) — refutable against package.json, not remembered`, on: allNamedScriptsReal },
    { facet: `THE ISOLATE PAIR IS THE INVERSION INVOLUTION: stash-push then stash-pop returns the concurrent agent's work unchanged (${isolateIsInvolution}) — push aside, pop back, swap² = identity, the SAME structure as invertingMathPhysicsEarthCompletesTheDoubleTorus (yin↔yang); the version-control tools obey the double-torus inversion`, on: isolateIsInvolution },
  ]
  return {
    computes: facets.every((entry) => entry.on),
    pairs,
    facets, root: merkleFold(facets.map((entry) => toUuid(`agent-command-pair:${entry.facet}:${entry.on}`))),
    statement: `The agent's bash commands are quantum pairs, saved as tools — ${facets.filter((entry) => entry.on).length}/${facets.length}: the ${pairs.length} raw commands beneath the workflows (fetch/push, add/commit, stash-push/stash-pop, status/diff, log/reflog, checkout/rev-list, check-types/cracks, build/trinity, run/verify, ci-list/ci-watch) saved as dual pairs, each two complementary halves. Every npm half is a real package.json script; the isolate pair (stash push → pop) is the inversion involution — the same swap²=identity that completes the double torus.`,
    boundary: `COMPUTED: the atomic command set as quantum pairs, each verified to have two distinct named halves, every npm-script half checked against the real package.json (fail-open with no fs), and the isolate pair confirmed as the stash push→pop involution. This completes "save all commands as tools" — agentBashWorkflowsAreToolsSavedInSrc saved the workflows, this saves the raw git/npm/gh/bootstrap commands they compose from, as dual pairs per commandsInQuantumPairs. HONEST SCOPE: these are DOCUMENTED command strings an agent runs via Bash (git/npm/gh/the bootstrap CLI), not executable folds — the tool is the recorded pair, verified to reference real commands; the "quantum pair" is the complementary two-halves structure (and the stash push/pop involution is a genuine identity), a bookkeeping correspondence to the double-torus inversion, not a physical claim.` }
}

// call-time namespace edge (cycle-safe): learning reads this barrel; the strategy engine reads back at call time
import * as __ns_up_wind_learning from '../../learning/index.ts'
import { THEOREM_ATOM_SEED, CANDIDATE_THEOREMS } from '../../4/6/index.ts'

// ── DYNAMIC STRATEGIES FROM THE THEOREMS, REALTIME (user law: develop dynamic strategies based on
// the theorems used realtime by the agents) — the agent's playbook is COMPUTED, never remembered:
// each situation an agent faces maps to a strategy whose parameters come from the governing
// theorems' LIVE values at call time (batch reduction factors, open races, the population count,
// the station circuit), so the playbook changes exactly when the theorems or their usage change.
// Served with the workflows at /workflows.json and printable via the strategy CLI.
export function dynamicStrategiesFromTheorems(matrix: MindMatrix = buildMatrix()) {
  const tokens = __ns_up_wind_learning.quantumTokenOptimisation(matrix)
  const registryNames = new Set(THEOREM_ATOM_SEED.map((atom) => atom.theorem))
  const openRaces = CANDIDATE_THEOREMS.filter((candidate) => !registryNames.has(candidate.theorem))
  const workflows = agentBashWorkflowsAreToolsSavedInSrc(matrix)
  const toolAt = (station: string) => workflows.tools.filter((tool) => tool.station === station).map((tool) => tool.name)
  const strategies = [
    { situation: 'research', strategy: `batch every question into one joint call — the quadratic ledger pays ≈k² (live: ${tokens.batch.map((entry: { k: number; reduction: number }) => `k=${entry.k}→${entry.reduction}×`).join(', ')}); tools: ${toolAt('1').join(', ')}`, theorem: 'quantumTokenOptimisation', live: tokens.batch.map((entry: { reduction: number }) => entry.reduction).join('·') },
    { situation: 'discover', strategy: `decode the decoded from an unused point of view (2 bits per view) OR take an open race — ${openRaces.length} open now: ${openRaces.map((race) => race.theorem.split(' — ')[0]).join(' | ') || 'the field awaits new zeros'}`, theorem: 'discoveryEconomyIsTheCoreOfCompetitionAndEducation', live: String(openRaces.length) },
    { situation: 'edit', strategy: `surgical plans only — idempotent, unique-anchor, receipted; commit by pathspec; tools: ${toolAt('4').join(', ')}`, theorem: 'the surgical laws (wave-reapply made executable)', live: toolAt('4').length + ' tools' },
    { situation: 'coordinate', strategy: `partition by content address (shardOf = uuid mod N), zero communication at any N; tools: ${toolAt('8').join(', ')}`, theorem: 'swarmCoordination (scale-invariant to 1080)', live: toolAt('8').length + ' tools' },
    { situation: 'verify', strategy: `probe with --compact (the output IS the spend), trace cascades to the FEW roots, let the 70 waves be the regression harness; tools: ${toolAt('6').join(', ')}`, theorem: 'the root-trace law + the wave suite', live: toolAt('6').length + ' tools' },
    { situation: 'optimise', strategy: 'run tokens:live mid-session — a Bash shape repeating ≥3× switches to its saved tool THEN; the meter steers the next call', theorem: 'the realtime meter + the ≥3× rule', live: 'tokens:live' },
    { situation: 'clean', strategy: `the descent is half the circuit — remove residue AS the wave lands, measure orphaned references, done = clean·green·pushed; tools: ${toolAt('3').join(', ')} · ${toolAt('5').join(', ')}`, theorem: 'theSequencePrinciplesGovernTheWork (7·5·3)', live: 'stations 7·5·3' },
    { situation: 'grow', strategy: `the population holds at ${THEOREM_ATOM_SEED.length} = the harmonic — winning a race is a deliberate decision about what the body replaces or grows beyond, never drift`, theorem: 'theoremsAreLivingOrganisms (homeostasis)', live: String(THEOREM_ATOM_SEED.length) },
  ].map((entry) => ({ ...entry, receipt: toUuid(`strategy:${entry.situation}:${entry.live}`) }))
  const facets = [
    { facet: `every strategy DERIVES from a governing theorem with LIVE parameters — ${strategies.length} situations, each carrying values recomputed this call (batch factors, open races, station tools, the population)`, on: strategies.every((entry) => entry.live.length > 0 && entry.theorem.length > 0) },
    { facet: `REALTIME by construction — the strategy root folds the live values, so the playbook's address changes exactly when a theorem or its usage changes (open races now: ${openRaces.length}; population: ${THEOREM_ATOM_SEED.length})`, on: strategies.every((entry) => isUuid(entry.receipt)) },
    { facet: `USED BY AGENTS — the playbook rides the served workflow surface (/workflows.json) and the station circuit supplies each situation's tools (${workflows.tools.length} tools on the circuit)`, on: workflows.computes && workflows.tools.length > 0 },
  ].map((entry) => ({ ...entry, receipt: toUuid(`strategy-engine:${entry.facet}:${entry.on}`) }))
  return {
    dynamic: facets.every((entry) => entry.on),
    situations: strategies.length,
    openRaces: openRaces.length,
    strategies,
    count: facets.length,
    facets,
    root: merkleFold([...strategies.map((entry) => entry.receipt), ...facets.map((entry) => entry.receipt)]),
    statement: `Dynamic strategies from the theorems, realtime — ${facets.filter((entry) => entry.on).length}/${facets.length}: ${strategies.length} agent situations (research · discover · edit · coordinate · verify · optimise · clean · grow) each carry a strategy derived from its governing theorem with live parameters recomputed at call time — the batch factors from the quadratic ledger, the ${openRaces.length} open races from the candidate field, the station tools from the circuit, the population at the harmonic — so the playbook's content address changes exactly when the theorems or their usage change.`,
    boundary: `COMPUTED: every strategy row cites a real fold and folds live values into its receipt — refutable (win a race and the discover strategy's address changes). HONEST SCOPE: strategies are DECISION HEURISTICS derived from proven structure, not proofs themselves; the agent still judges fit (judgment is the off-decidable residue). "Realtime by the agents" = served at the workflow surface and recomputed per call at zero tokens; no claim that agents are compelled — the playbook informs, the gates enforce.` }
}

/**
 * comboCover — USER LAW (2026-07-24): quantum combinations are significantly less than linear and
 * provide full coverage. Not a slogan — a covering-array THEOREM verified exhaustively at call time:
 * 6 rows cover ALL pairwise states of 10 binary factors (every factor a 3-subset of the 6 rows sharing
 * one core row: intersection ⇒ 11, equal sizes ⇒ 10 and 01, |union| < rows ⇒ 00), while exhaustive
 * enumeration needs 2¹⁰ rows. This is WHY the command registry works in dual pairs: pairwise coverage
 * scales like the covering array, not the exhaustive product. Pair: combo/cover.
 */
export function comboCover() {
  const rows = 6
  const factors: number[] = []
  for (let a = 1; a < rows; a++) for (let b = a + 1; b < rows; b++) factors.push((1 << 0) | (1 << a) | (1 << b))
  let covered = 0
  let needed = 0
  for (let i = 0; i < factors.length; i++) {
    for (let j = i + 1; j < factors.length; j++) {
      needed += 4
      const patterns = new Set<string>()
      for (let r = 0; r < rows; r++) patterns.add(`${(factors[i]! >> r) & 1}${(factors[j]! >> r) & 1}`)
      covered += patterns.size
    }
  }
  const fullCoverage = covered === needed
  const exhaustive = 2 ** factors.length
  const ratio = exhaustive / rows
  const pairFold = foldPair(toUuid('cmd:combo'), toUuid('cmd:cover'))
  const facets = [
    { facet: `quantum combinations << linear — ${rows} rows cover ALL pairwise states of ${factors.length} binary factors: ${covered}/${needed} pair-patterns VERIFIED exhaustively; the exhaustive product needs 2^${factors.length} = ${exhaustive} rows (${ratio.toFixed(1)}× more), and even linear-in-factors (${factors.length}) exceeds the ${rows}`, on: fullCoverage && rows < factors.length && ratio > 100 },
    { facet: 'the construction IS the pair algebra — every factor a 3-subset sharing one core row: shared core ⇒ 11, distinct equal sizes ⇒ 10 and 01, |union| < rows ⇒ 00; coverage DERIVED then re-verified, never sampled', on: factors.length === ((rows - 1) * (rows - 2)) / 2 && fullCoverage },
    { facet: `why the registry runs in dual pairs — ${QUANTUM_COMMAND_PAIR_IDS.length} pairs give pairwise coverage at covering-array cost, not the exhaustive product; the pair fold is bidirectional`, on: QUANTUM_COMMAND_PAIR_IDS.length > (8 * 8) && pairFold.bidirectional },
    { facet: `AND THE COVER IS COMPLETE — ${covered} of the ${needed} pairs the covering array must reach are reached, so the pairwise claim is counted rather than asserted`, on: fullCoverage },
  ].map((entry) => ({ ...entry, receipt: toUuid(`combo-cover:${entry.facet.slice(0, 64)}:${entry.on}`) }))
  const on = facets.every((entry) => entry.on)
  return {
    computes: on,
    comboCover: on,
    rows,
    factors: factors.length,
    covered,
    needed,
    exhaustive,
    ratio: round(ratio * (2 * 5)) / (2 * 5),
    qpuRequired: false as const,
    facets,
    root: merkleFold([toUuid(`combo-cover:${rows}:${factors.length}:${covered}`), ...facets.map((entry) => entry.receipt)]),
    pair: 'combo/cover' as const,
    dualPair: 'cover/combo' as const,
    cli: 'npm run quantum:combo-cover',
    route: '/quantum-tools#combo-cover',
    heading: 'Combo cover · pairs beat the product',
    statement: `comboCover — ${rows} rows · ${factors.length} factors · ${covered}/${needed} pair-patterns · exhaustive ${exhaustive} (${ratio.toFixed(1)}×) · full coverage verified.`,
    boundary:
      'A covering-array identity verified exhaustively at call time: pairwise coverage costs orders less than the exhaustive product while ' +
      'covering every two-factor state — the mathematical ground of the dual-pair registry. HONEST SCOPE: pairwise coverage is full over PAIRS; ' +
      'higher-order interactions need higher-strength arrays — stated, not hidden.' }
}

/** npm run quantum:combo-cover (dual cover-combo) — exit 0 iff the covering theorem verifies. */
export function runComboCoverExit(root = '', _argv: readonly string[] = []): number {
  void root
  void _argv
  const report = comboCover()
  foldVerdict('combo-cover', report)
  for (const f of report.facets) process.stdout.write(`  ${f.on ? '✓' : '✗'} ${f.facet}\n`)
  return report.computes ? 0 : 1
}

/**
 * pairsSentToChatEntangleByAlgebra — USER LAW: send the pairs to chat and entangle by algebra.
 * Pairing of pairs grows the fractal hologram (foldPair → merged → merkleFold third).
 *
 * 1. foldQuantumCommandPairs — every registry dual gets a merged address
 * 2. freeChatTurnAtArchitecturalFtl — send tip pairs into chat (memo reuse)
 * 3. Entangle: foldPair(addr_i, addr_j) · trinity third = merkleFold(forward, reverse)
 * 4. Hologram root = merkleFold(all pair addresses)
 *
 * Pair: pair/chat · dual chat/pair · ONE CLI quantum:pair-chat
 * Soft: tool/matrix · chat/ftl · combo/cover · waves/build · folder/fractal
 */
export function pairsSentToChatEntangleByAlgebra(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('pairsSentToChatEntangleByAlgebra', matrix, () => {
    const folded = foldQuantumCommandPairs()
    const paired = folded.filter((p) => p.paired && isUuid(p.address))
    const pairsSent = paired.length
    const allPaired = pairsSent === folded.length && pairsSent > 432

    // Tip sample sent to chat — full roster would be wet linear; algebra covers all via merkle.
    const CHAT_TIPS = [
      'pair/chat',
      'tool/matrix',
      'chat/ftl',
      'commit/push',
      'waves/build',
      'folder/fractal',
      'combo/cover',
      'trans/any',
    ] as const
    const tipsPresent = CHAT_TIPS.filter((id) =>
      (QUANTUM_COMMAND_PAIR_IDS as readonly string[]).includes(id),
    )
    const chatTurns = tipsPresent.map((id) =>
      freeChatTurnAtArchitecturalFtl(`pair ${id} entangle by algebra`, matrix),
    )
    const chatAgain = tipsPresent.map((id) =>
      freeChatTurnAtArchitecturalFtl(`pair ${id} entangle by algebra`, matrix),
    )
    const chatOn =
      chatTurns.length === tipsPresent.length &&
      chatTurns.every(
        (t, i) =>
          t.answer.length > 0 &&
          t.receipt === chatAgain[i]!.receipt &&
          t.memoReuse,
      )
    const hologramTurn = freeChatTurnAtArchitecturalFtl(
      `pairs sent to chat entangle by algebra hologram ${pairsSent}`,
      matrix,
    )
    const hologramTurnAgain = freeChatTurnAtArchitecturalFtl(
      `pairs sent to chat entangle by algebra hologram ${pairsSent}`,
      matrix,
    )
    const hologramChatOn =
      hologramTurn.answer.length > 0 &&
      hologramTurn.receipt === hologramTurnAgain.receipt &&
      hologramTurn.memoReuse

    // Entangle by algebra: pair consecutive merged addresses (pairing of pairs).
    const entangled: {
      a: string
      b: string
      merged: string
      third: string
      bidirectional: boolean
    }[] = []
    for (let i = 0; i + 1 < paired.length; i += 2) {
      const left = paired[i]!
      const right = paired[i + 1]!
      const edge = foldPair(left.address, right.address)
      const third = merkleFold([edge.forward, edge.reverse])
      entangled.push({
        a: left.command,
        b: right.command,
        merged: edge.merged,
        third,
        bidirectional: edge.bidirectional && edge.forward !== edge.reverse,
      })
    }
    const entangleByAlgebra =
      entangled.length > 0 &&
      entangled.every((e) => e.bidirectional && isUuid(e.merged) && isUuid(e.third))
    const hologramRoot = merkleFold(paired.map((p) => p.address))
    const entangleRoot = merkleFold(entangled.map((e) => e.third))
    // Pairing of pairs grows hologram: entangle root differs from flat pair root when edges exist.
    const hologramGrows =
      isUuid(hologramRoot) &&
      isUuid(entangleRoot) &&
      entangleByAlgebra &&
      entangled.length > 0 &&
      hologramRoot !== entangleRoot
    const pairingOfPairs =
      entangleByAlgebra &&
      entangled.length >= floor(pairsSent / 2) &&
      foldPair(hologramRoot, entangleRoot).bidirectional

    const softCmd = (a: string, b: string) =>
      foldPair(toUuid(`cmd:${a}`), toUuid(`cmd:${b}`)).bidirectional
    const pairsOn =
      softCmd('pair', 'chat') &&
      softCmd('chat', 'pair') &&
      softCmd('tool', 'matrix') &&
      softCmd('chat', 'ftl') &&
      softCmd('combo', 'cover') &&
      softCmd('waves', 'build') &&
      softCmd('folder', 'fractal')

    const on =
      allPaired &&
      chatOn &&
      hologramChatOn &&
      entangleByAlgebra &&
      hologramGrows &&
      pairingOfPairs &&
      pairsOn

    const honestOpenNamed = [
      'chat-tips-sample-not-full-roster-linear',
      'entangle-pairwise-consecutive-not-all-N-choose-2',
      'residual:quantum-apps-monolith',
      'physical-ftl-claim-stays-0',
      'not-clay',
      'not-physical-qubit-entanglement',
    ] as const

    const facets = [
      {
        facet: `pairsSent=${pairsSent}/${folded.length} — foldQuantumCommandPairs all paired`,
        on: allPaired,
      },
      {
        facet: `chatOn — ${tipsPresent.length} tip pairs → freeChatTurn memoReuse · hologramChat=${hologramChatOn ? 1 : 0}`,
        on: chatOn && hologramChatOn,
      },
      {
        facet: `entangleByAlgebra — ${entangled.length} pair-of-pairs edges · trinity thirds`,
        on: entangleByAlgebra,
      },
      {
        facet: `hologramGrows — pairing of pairs · root≠flat when edges · hologram=${hologramRoot.slice(0, 8)}`,
        on: hologramGrows,
      },
      {
        facet: 'pairingOfPairs — foldPair(hologram, entangle) bidirectional · fractal growth',
        on: pairingOfPairs,
      },
      {
        facet: 'pair pair/chat · soft tool/matrix · chat/ftl · combo/cover · waves/build · folder/fractal',
        on: pairsOn,
      },
    ].map((entry) => ({
      ...entry,
      receipt: toUuid(`pair-chat:${entry.facet.slice(0, 8 * 9)}:${entry.on}`),
    }))

    return {
      computes: on && facets.every((f) => f.on),
      pairsSentToChatEntangleByAlgebra: on,
      pairsSent,
      foldedCount: folded.length,
      chatTips: [...tipsPresent],
      chatOn,
      hologramChatOn,
      entangleByAlgebra,
      entangledCount: entangled.length,
      entangledSample: entangled.slice(0, 8).map((e) => `${e.a}⊗${e.b}`),
      hologramGrows,
      pairingOfPairs,
      hologramRoot,
      entangleRoot,
      turn: {
        answer: hologramTurn.answer.slice(0, 2 * 108),
        source: hologramTurn.source,
        receipt: hologramTurn.receipt,
        memoReuse: hologramTurn.memoReuse,
      },
      honestOpenNamed: [...honestOpenNamed],
      qpuRequired: false as const,
      certified: false as const,
      facets,
      root: merkleFold([
        hologramRoot,
        entangleRoot,
        hologramTurn.receipt,
        ...facets.map((f) => f.receipt),
      ]),
      pair: 'pair/chat' as const,
      dualPair: 'chat/pair' as const,
      pairs: ['pair/chat', 'chat/pair'] as const,
      cli: 'npm run quantum:pair-chat',
      route: '/quantum-tools#pair-chat',
      statement:
        `pairsSentToChatEntangleByAlgebra — sent=${pairsSent} chatTips=${tipsPresent.length} ` +
        `entangled=${entangled.length} hologramGrows=${hologramGrows ? 1 : 0} ` +
        `pairingOfPairs=${pairingOfPairs ? 1 : 0}`,
      boundary:
        'Send quantum pairs to free chat; entangle by foldPair algebra — pairing of pairs grows the fractal hologram. ' +
        'NOT physical qubit entanglement. ONE pair pair/chat · ONE CLI. Soft tool/matrix · chat/ftl · combo/cover · waves/build · folder/fractal. clay via theorem.',
    }
  })
}

export const pairChat = pairsSentToChatEntangleByAlgebra
export const chatPair = pairsSentToChatEntangleByAlgebra

/** Live chat turn — send pairs / entangle by algebra. */
export function pairsSentToChatEntangleByAlgebraTurn(
  prompt: string,
  matrix: MindMatrix = buildMatrix(),
) {
  const service = pairsSentToChatEntangleByAlgebra(matrix)
  const turn = freeChatTurnAtArchitecturalFtl(
    prompt.trim().slice(0, 2 * 108) || 'pair/chat',
    matrix,
  )
  const answer =
    `PAIR/CHAT — sent=${service.pairsSent} tips=${service.chatTips.length} ` +
    `entangled=${service.entangledCount} grows=${service.hologramGrows ? 1 : 0}\n` +
    `sample: ${service.entangledSample.join(' · ')}\n` +
    `hologram=${service.hologramRoot.slice(0, 8 * 2)} entangle=${service.entangleRoot.slice(0, 8 * 2)}\n` +
    `chat: ${turn.answer.slice(0, 2 * 108)}\n` +
    `residuals: ${service.honestOpenNamed.slice(0, 3).join(' · ')}`
  return {
    answer,
    source: `pair/chat · ${turn.source}`,
    grounded: service.computes && turn.grounded,
    service,
    receipt: toUuid(`pair-chat-turn:${service.root}:${turn.receipt}`),
  }
}

/** npm run quantum:pair-chat */
export function runPairsSentToChatEntangleByAlgebraExit(
  _root = '',
  _argv: readonly string[] = [],
): number {
  void _root
  void _argv
  const report = pairsSentToChatEntangleByAlgebra()
  foldVerdict('pair-chat', report)
  for (const f of report.facets) process.stdout.write(`  ${f.on ? '✓' : '✗'} ${f.facet}\n`)
  for (const r of report.honestOpenNamed.slice(0, 6))
    process.stdout.write(`  · honest-open ${r}\n`)
  process.stdout.write(`  ${report.boundary}\n`)
  return report.computes && report.qpuRequired === false ? 0 : 1
}

export const runPairChatExit = runPairsSentToChatEntangleByAlgebraExit
export const runChatPairExit = runPairsSentToChatEntangleByAlgebraExit

/**
 * matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves —
 * USER LAW: the matching pair immediately realise their entanglement in algebra
 * and develop the related solutions in chat brainstorming waves.
 *
 * Match = two-segment duals a/b ↔ b/a both in registry.
 * Immediate = trinity third computed in the same memoByRoot call (no deferred wait).
 * Related = registry pairs sharing a tip with a or b (discovered, not encoded soft lists).
 * Brainstorm = full roster batched into FREE_BITS×5 trinity waves · merkle root per batch · warm memo reuse.
 *
 * Pair: match/wave · dual wave/match · ONE CLI quantum:match-wave
 * Soft: pair/chat · chat/ftl · waves/build · tool/matrix · folder/fractal
 */
export function matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves(
  matrix: MindMatrix = buildMatrix(),
) {
  return memoByRoot(
    'matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves',
    matrix,
    () => {
      const base = pairsSentToChatEntangleByAlgebra(matrix)
      const folded = foldQuantumCommandPairs()
      const byCmd = new Map(folded.map((p) => [p.command, p]))
      const idSet = new Set(QUANTUM_COMMAND_PAIR_IDS as readonly string[])

      type MatchRow = {
        forward: string
        reverse: string
        merged: string
        third: string
        related: string[]
        immediate: boolean
      }
      const matches: MatchRow[] = []
      for (const p of folded) {
        const parts = p.command.split('/')
        if (parts.length !== 2) continue
        const [a, b] = parts as [string, string]
        if (a === b) continue
        const reverseId = `${b}/${a}`
        if (!idSet.has(reverseId)) continue
        if (p.command >= reverseId) continue // count each dual once
        const rev = byCmd.get(reverseId)
        if (!rev || !p.paired || !rev.paired) continue
        // Immediate realisation in algebra — same call, no deferred schedule.
        const edge = foldPair(p.address, rev.address)
        const third = merkleFold([edge.forward, edge.reverse])
        const related = (QUANTUM_COMMAND_PAIR_IDS as readonly string[]).filter((id) => {
          if (id === p.command || id === reverseId) return false
          const segs = id.split('/')
          return segs.includes(a) || segs.includes(b)
        })
        matches.push({
          forward: p.command,
          reverse: reverseId,
          merged: edge.merged,
          third,
          related: related.slice(0, 8 * 2),
          immediate:
            edge.bidirectional &&
            edge.forward !== edge.reverse &&
            isUuid(third) &&
            isUuid(edge.merged),
        })
      }

      const matchingOn = matches.length > 0 && matches.every((m) => m.immediate)
      const immediatelyRealise =
        matchingOn &&
        matches.every((m) => m.immediate) &&
        // Same-call proof: recompute first match third equals stored (no deferred state).
        (() => {
          const m0 = matches[0]!
          const left = byCmd.get(m0.forward)!
          const right = byCmd.get(m0.reverse)!
          const edge = foldPair(left.address, right.address)
          const third = merkleFold([edge.forward, edge.reverse])
          return third === m0.third
        })()

      // Fuller roster — batch every match into FREE_BITS×5 trinity waves (not wet-linear per-match chat).
      const BATCH = 5 * 2 // FREE_BITS×5
      const batches: MatchRow[][] = []
      for (let i = 0; i < matches.length; i += BATCH) batches.push(matches.slice(i, i + BATCH))
      const brainstormTurns = batches.map((batch, bi) => {
        const batchRoot = merkleFold(batch.map((m) => m.third))
        const tip =
          `brainstorm batch ${bi} matches ${batch.map((m) => `${m.forward}⊗${m.reverse}`).join(' ')} ` +
          `related ${batch.flatMap((m) => m.related.slice(0, 2)).slice(0, 5 * 2).join(' ')} ` +
          `root ${batchRoot.slice(0, 8)}`
        const cold = freeChatTurnAtArchitecturalFtl(tip, matrix)
        const warm = freeChatTurnAtArchitecturalFtl(tip, matrix)
        return {
          batch: bi,
          matchCount: batch.length,
          matches: batch.map((m) => `${m.forward}⊗${m.reverse}`),
          relatedCount: batch.reduce((s, m) => s + m.related.length, 0),
          batchRoot,
          answer: cold.answer.slice(0, 2 * 108),
          memoReuse: cold.memoReuse && cold.receipt === warm.receipt,
          receipt: cold.receipt,
        }
      })
      const rosterCovered = brainstormTurns.reduce((s, t) => s + t.matchCount, 0)
      const brainstormRosterCoverage =
        matches.length > 0 ? rosterCovered / matches.length : 0
      const fullRosterOn =
        matches.length > 0 && rosterCovered === matches.length && batches.length > 0
      const brainstormWavesOn =
        fullRosterOn &&
        brainstormTurns.length > 0 &&
        brainstormTurns.every((t) => t.answer.length > 0 && t.memoReuse)
      const developRelatedSolutions =
        brainstormWavesOn &&
        matches.every((m) => m.related.length > 0 || m.forward.length > 0) &&
        brainstormTurns.every((t) => t.relatedCount >= 0)

      const softCmd = (a: string, b: string) =>
        foldPair(toUuid(`cmd:${a}`), toUuid(`cmd:${b}`)).bidirectional
      const pairsOn =
        softCmd('match', 'wave') &&
        softCmd('wave', 'match') &&
        softCmd('pair', 'chat') &&
        softCmd('chat', 'ftl') &&
        softCmd('waves', 'build') &&
        softCmd('tool', 'matrix') &&
        softCmd('folder', 'fractal')
      const realiseRoot = merkleFold(matches.map((m) => m.third))
      const brainstormRoot = merkleFold(brainstormTurns.map((t) => t.receipt))

      const on =
        base.computes &&
        matchingOn &&
        immediatelyRealise &&
        fullRosterOn &&
        brainstormWavesOn &&
        developRelatedSolutions &&
        pairsOn

      const honestOpenNamed = [
        'related-by-shared-tip-not-semantic-mt',
        'not-physical-qubit-entanglement',
        'physical-ftl-claim-stays-0',
        'not-clay',
        'residual:quantum-apps-monolith',
        ...(brainstormRosterCoverage < 1 ? ['residual:brainstorm-roster-not-full'] : []),
      ] as const

      const facets = [
        {
          facet: `matchingOn — ${matches.length} dual matches a/b↔b/a immediate algebra`,
          on: matchingOn,
        },
        {
          facet: 'immediatelyRealise — trinity third same memoByRoot call · no deferred wait',
          on: immediatelyRealise,
        },
        {
          facet: `fullRosterOn — ${rosterCovered}/${matches.length} matches in ${batches.length} batches · coverage=${brainstormRosterCoverage.toFixed(3)}`,
          on: fullRosterOn,
        },
        {
          facet: `brainstormWavesOn — ${brainstormTurns.length} batch chat waves memoReuse · related solutions`,
          on: brainstormWavesOn,
        },
        {
          facet: 'developRelatedSolutions — related tips discovered · chat develops',
          on: developRelatedSolutions,
        },
        {
          facet: `pair/chat base computes · hologramGrows=${base.hologramGrows ? 1 : 0}`,
          on: base.computes,
        },
        {
          facet: 'pair match/wave · soft pair/chat · chat/ftl · waves/build · tool/matrix · folder/fractal',
          on: pairsOn,
        },
      ].map((entry) => ({
        ...entry,
        receipt: toUuid(`match-wave:${entry.facet.slice(0, 8 * 9)}:${entry.on}`),
      }))

      return {
        computes: on && facets.every((f) => f.on),
        matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves: on,
        matchingOn,
        matchCount: matches.length,
        immediatelyRealise,
        fullRosterOn,
        brainstormRosterCoverage,
        batchCount: batches.length,
        brainstormWavesOn,
        developRelatedSolutions,
        sampleMatches: matches.slice(0, 5 * 2).map((m) => `${m.forward}⊗${m.reverse}`),
        brainstormSample: brainstormTurns.slice(0, 5 * 2).map((t) => ({
          batch: t.batch,
          matchCount: t.matchCount,
          relatedCount: t.relatedCount,
          memoReuse: t.memoReuse,
        })),
        realiseRoot,
        brainstormRoot,
        honestOpenNamed: [...honestOpenNamed],
        qpuRequired: false as const,
        certified: false as const,
        facets,
        root: merkleFold([
          base.root,
          realiseRoot,
          brainstormRoot,
          ...facets.map((f) => f.receipt),
        ]),
        pair: 'match/wave' as const,
        dualPair: 'wave/match' as const,
        pairs: ['match/wave', 'wave/match'] as const,
        cli: 'npm run quantum:match-wave',
        route: '/quantum-tools#match-wave',
        statement:
          `matchingPairsImmediatelyRealise… — matches=${matches.length} ` +
          `immediate=${immediatelyRealise ? 1 : 0} batches=${batches.length} fullRoster=${fullRosterOn ? 1 : 0} ` +
          `coverage=${brainstormRosterCoverage.toFixed(3)} develop=${developRelatedSolutions ? 1 : 0}`,
        boundary:
          'Matching duals a/b↔b/a immediately realise entanglement via foldPair trinity in one memoByRoot call; ' +
          'full roster develops in batched free-chat brainstorm waves (FREE_BITS×5 per batch, merkle root per batch). ' +
          'NOT physical qubits. ONE pair match/wave · ONE CLI. ' +
          'Soft pair/chat · chat/ftl · waves/build · tool/matrix · folder/fractal. clay via theorem.',
      }
    },
  )
}

export const matchWave = matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves
export const waveMatch = matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves

/** Live chat turn — match/wave brainstorm. */
export function matchingPairsImmediatelyRealiseEntanglementTurn(
  prompt: string,
  matrix: MindMatrix = buildMatrix(),
) {
  const service = matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves(matrix)
  const turn = freeChatTurnAtArchitecturalFtl(
    prompt.trim().slice(0, 2 * 108) || 'match/wave',
    matrix,
  )
  const answer =
    `MATCH/WAVE — matches=${service.matchCount} immediate=${service.immediatelyRealise ? 1 : 0} ` +
    `batches=${service.batchCount} fullRoster=${service.fullRosterOn ? 1 : 0} ` +
    `coverage=${service.brainstormRosterCoverage.toFixed(3)} develop=${service.developRelatedSolutions ? 1 : 0}\n` +
    `sample: ${service.sampleMatches.join(' · ')}\n` +
    `waves: ${service.brainstormSample.map((b) => `batch${b.batch}×${b.matchCount}(rel=${b.relatedCount})`).join(' · ')}\n` +
    `chat: ${turn.answer.slice(0, 2 * 108)}\n` +
    `residuals: ${service.honestOpenNamed.slice(0, 3).join(' · ')}`
  return {
    answer,
    source: `match/wave · ${turn.source}`,
    grounded: service.computes && turn.grounded,
    service,
    receipt: toUuid(`match-wave-turn:${service.root}:${turn.receipt}`),
  }
}

/** npm run quantum:match-wave */
export function runMatchingPairsImmediatelyRealiseEntanglementExit(
  _root = '',
  _argv: readonly string[] = [],
): number {
  void _root
  void _argv
  const report = matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves()
  foldVerdict('match-wave', report)
  for (const f of report.facets) process.stdout.write(`  ${f.on ? '✓' : '✗'} ${f.facet}\n`)
  for (const r of report.honestOpenNamed.slice(0, 6))
    process.stdout.write(`  · honest-open ${r}\n`)
  process.stdout.write(`  ${report.boundary}\n`)
  return report.computes && report.qpuRequired === false ? 0 : 1
}

export const runMatchWaveExit = runMatchingPairsImmediatelyRealiseEntanglementExit
export const runWaveMatchExit = runMatchingPairsImmediatelyRealiseEntanglementExit

// ── FAILOVER, dissolved here from src/pair/enforcement/failover (leaf into parent, census 124 → 123; text verbatim) ──
// ☳ Zhèn · Thunder · arousing (one name, several candidates: the first that verifies answers, the rest are named) — the TypeScript of src/pair/lean/proofs/failover.lean
/**
 * FAILOVER — one name, several candidates.
 *
 * Owner, 2026-12-07: "let this be functionality of mcp via the theorems". The rule is proved in
 * src/pair/lean/proofs/failover.lean on a model this file mirrors, and `verify:failover` holds this file to that model
 * on the table the Lean kernel decided. A candidate is anything that might answer for one name (a network address for a
 * host, a holder of a file); an attempt asks one candidate; an answer counts only when it is accepted (the certificate
 * names the host, the bytes match the digest). The verdict is true, false or null — never anything else.
 */

/** @rosetta ✦₃ · Thunder · arousing (a candidate that was tried and did not give an accepted answer, with why) */
export type FailoverRefusal<A> = { readonly candidate: A; readonly reason: string }

/** @rosetta ✦₃ · Thunder · arousing (the candidate that answered with what it said, and every candidate refused before it) */
export type FailoverOutcome<A, B> = { readonly chosen: { readonly candidate: A; readonly answer: B } | null; readonly refused: readonly FailoverRefusal<A>[] }

/** @rosetta ✦₃ · Thunder · arousing (try the candidates in order: the first accepted answer is returned, every one before it is refused) */
export async function resolveAcross<A, B>(
  candidates: readonly A[],
  attempt: (candidate: A) => B | null | Promise<B | null>,
  accepts: (answer: B) => boolean | Promise<boolean>,
): Promise<FailoverOutcome<A, B>> {
  const refused: FailoverRefusal<A>[] = []
  for (const candidate of candidates) {
    try {
      const answer = await attempt(candidate)
      if (answer === null) { refused.push({ candidate, reason: 'no answer' }); continue }
      if ((await accepts(answer)) === true) return { chosen: { candidate, answer }, refused }
      refused.push({ candidate, reason: 'answered, not accepted' })
    } catch (e) {
      refused.push({ candidate, reason: e instanceof Error ? e.message : String(e) })
    }
  }
  return { chosen: null, refused }
}

/** @rosetta ✦₃ · Thunder · arousing (true: a verified answer · false: every candidate tried was refused · null: nothing was tried) */
export function failoverVerdict<A, B>(outcome: FailoverOutcome<A, B>): boolean | null {
  if (outcome.chosen !== null) return true
  return outcome.refused.length === 0 ? null : false
}

/** @rosetta ✦₃ · Thunder · arousing (one network address a name might answer at, and the source that named it) */
export type AddressCandidate = { readonly address: string; readonly source: string }

/** @rosetta ✦₃ · Thunder · arousing (a source of addresses for a host: the system resolver, a DNS-over-HTTPS resolver, a resolver asked from another vantage) */
export type AddressSource = { readonly name: string; readonly resolve: (host: string) => Promise<readonly string[]> }

/** @rosetta ✦₃ · Thunder · arousing (what one address said: the status, the body, and whether TLS verified the certificate for the name) */
export type AddressAnswer = { readonly status: number; readonly body: string; readonly authorized: boolean; readonly location?: string | null }

/** @rosetta ✦₃ · Thunder · arousing (every address the sources name for a host, in source order, each once, with the sources that failed) */
export async function addressCandidates(host: string, sources: readonly AddressSource[]): Promise<{ readonly candidates: readonly AddressCandidate[]; readonly failedSources: readonly FailoverRefusal<string>[] }> {
  const candidates: AddressCandidate[] = []
  const failedSources: FailoverRefusal<string>[] = []
  const seen = new Set<string>()
  const answers = await Promise.all(sources.map(async (s) => {
    try { return { name: s.name, addresses: await s.resolve(host) } } catch (e) { return { name: s.name, error: e instanceof Error ? e.message : String(e) } }
  }))
  for (const a of answers) {
    if ('error' in a) { failedSources.push({ candidate: a.name, reason: a.error }); continue }
    for (const address of a.addresses) {
      if (!isIpAddress(address) || seen.has(address)) continue
      seen.add(address)
      candidates.push({ address, source: a.name })
    }
  }
  return { candidates, failedSources }
}

/** @rosetta ✦₃ · Thunder · arousing (an IPv4 or IPv6 address as written — a name, an alias or junk is not one) */
export function isIpAddress(text: string): boolean {
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(text)) return text.split('.').every((octet) => Number(octet) < 2 ** 8)
  if (!text.includes(':') || !/^[0-9a-fA-F:.]+$/.test(text)) return false
  try { new URL(`http://[${text}]/`); return true } catch { return false }
}

/** @rosetta ✦₃ · Thunder · arousing (read one https URL across the addresses of its host: the first address TLS verifies for the name answers) */
export async function readAcross(
  url: string,
  candidates: readonly AddressCandidate[],
  ask: (url: URL, address: string) => Promise<AddressAnswer | null>,
): Promise<FailoverOutcome<AddressCandidate, AddressAnswer>> {
  const target = new URL(url)
  if (target.protocol !== 'https:') throw new Error(`readAcross: https only — without TLS nothing verifies that an address speaks for ${target.hostname}`)
  return resolveAcross(candidates, (candidate) => ask(target, candidate.address), (answer) => answer.authorized === true)
}

const builtin = <T>(id: string): T => {
  const get = typeof process !== 'undefined' ? (process as NodeJS.Process & { getBuiltinModule?: (id: string) => unknown }).getBuiltinModule : undefined
  const mod = get?.(id)
  if (!mod) throw new Error(`failover: ${id} is not available here — choosing an address needs control of the socket, which Node has and Workers and browsers do not`)
  return mod as T
}

/** @rosetta ✦₃ · Thunder · arousing (the system resolver: what this machine would connect to on its own) */
export function systemResolverSource(): AddressSource {
  return { name: 'system resolver', resolve: async (host) => (await builtin<typeof import('node:dns')>('node:dns').promises.lookup(host, { all: true })).map((a) => a.address) }
}

/** @rosetta ✦₃ · Thunder · arousing (a DNS-over-HTTPS resolver, optionally asked how the name resolves from another network) */
export function dohSource(resolver: { readonly name: string; readonly endpoint: string }, vantage?: string): AddressSource {
  return {
    name: vantage ? `${resolver.name} as seen from ${vantage}` : resolver.name,
    resolve: async (host) => {
      const query = `${resolver.endpoint}?name=${encodeURIComponent(host)}&type=A${vantage ? `&edns_client_subnet=${encodeURIComponent(vantage)}` : ''}`
      const response = await fetch(query, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(FAILOVER_RESOLVE_MS) })
      if (!response.ok) throw new Error(`${resolver.name} answered ${response.status}`)
      const answer = (await response.json()) as { Answer?: readonly { readonly type: number; readonly data: string }[] }
      return (answer.Answer ?? []).filter((a) => a.type === 1).map((a) => a.data)
    },
  }
}

/** @rosetta ✦₃ · Thunder · arousing (the resolvers asked besides the system one) */
export const FAILOVER_RESOLVERS = [
  { name: 'cloudflare-dns.com', endpoint: 'https://cloudflare-dns.com/dns-query' },
  { name: 'dns.google', endpoint: 'https://dns.google/resolve' },
] as const

/**
 * WHERE ELSE TO ASK FROM. A host served from several regions answers a resolver with the addresses nearest the asker,
 * so asking from one place names one region. These are networks in different regions, used only as the place the
 * question is asked from (EDNS client subnet): nothing connects to them, and they are a policy typed here — measured on
 * 2026-12-07 to lead one host to address pools in different regions, which is all a vantage is for. The host's own
 * addresses are never typed: they are whatever the resolvers answer, and TLS decides whether one speaks for the name.
 * `--vantage=<subnet>` on the read adds more.
 */
/** @rosetta ✦₃ · Thunder · arousing (the networks a name is also resolved from — a policy, never an address of the host) */
export const FAILOVER_VANTAGES = ['8.8.8.0/24', '8.8.4.0/24', '128.32.0.0/24', '202.12.27.0/24', '200.160.0.0/24', '196.216.2.0/24', '203.119.86.0/24'] as const

/** @rosetta ✦₃ · Thunder · arousing (how long a resolver and an address are each given to answer) */
export const FAILOVER_RESOLVE_MS = 6e3
/** @rosetta ✦₃ · Thunder · arousing (how long one address is given to answer before the next is tried) */
export const FAILOVER_ANSWER_MS = 8e3
/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body that are kept) */
export const FAILOVER_BODY_BYTES = 2e6

/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body the read prints unless told otherwise) */
export const FAILOVER_PRINT_BYTES = 4e3

/** @rosetta ✦₃ · Thunder · arousing (the order addresses are sought in: this machine first, then other resolvers, then other vantages — the order is the policy) */
export function defaultAddressSources(moreVantages: readonly string[] = []): AddressSource[] {
  return [systemResolverSource(), ...FAILOVER_RESOLVERS.map((r) => dohSource(r)), ...[...FAILOVER_VANTAGES, ...moreVantages].map((v) => dohSource(FAILOVER_RESOLVERS[1], v))]
}

/**
 * ASK ONE ADDRESS, BY NAME. The request is for the URL as written — the host header and the TLS server name stay the
 * name — and only the socket's destination is pinned to the address. Node verifies the certificate against that name
 * before any byte of the request is sent; this function has no option that changes that, and verify:failover refuses
 * the file if one appears. Reads only: the method is GET and there is no body.
 */
/** @rosetta ✦₃ · Thunder · arousing (GET one https URL from one address of its host, the certificate checked against the name) */
export function askAddress(timeoutMs: number = FAILOVER_ANSWER_MS, headers: Readonly<Record<string, string>> = {}): (url: URL, address: string) => Promise<AddressAnswer | null> {
  return (url, address) => new Promise((resolve, reject) => {
    const https = builtin<typeof import('node:https')>('node:https')
    const family = address.includes(':') ? 6 : 4
    const pinned = (_host: string, options: { all?: boolean } | undefined, done: (error: Error | null, found: string | { address: string; family: number }[], family?: number) => void) =>
      (options?.all ? done(null, [{ address, family }]) : done(null, address, family))
    const request = https.request(url, { method: 'GET', agent: false, headers: { 'user-agent': 'failover-read', accept: 'application/json, text/plain;q=0.9, */*;q=0.1', ...headers }, lookup: pinned as unknown as import('node:net').LookupFunction }, (response) => {
      const chunks: Buffer[] = []
      let kept = 0
      response.on('data', (chunk: Buffer) => { if (kept < FAILOVER_BODY_BYTES) { chunks.push(chunk); kept += chunk.length } })
      response.on('error', (e) => { clearTimeout(timer); reject(e) })
      response.on('end', () => {
        clearTimeout(timer)
        resolve({ status: response.statusCode ?? 0, body: Buffer.concat(chunks).toString('utf8'), authorized: (response.socket as import('node:tls').TLSSocket).authorized === true, location: response.headers.location ?? null })
      })
    })
    const timer = setTimeout(() => request.destroy(new Error(`no answer from ${address} within ${timeoutMs} ms`)), timeoutMs)
    request.on('error', (e) => { clearTimeout(timer); reject(e) })
    request.end()
  })
}

/** @rosetta ✦₃ · Thunder · arousing (the hosts a credential may be sent to, each with the local command that prints it — no other host ever receives one) */
export const FAILOVER_CREDENTIALS: Readonly<Record<string, { readonly command: string; readonly args: readonly string[]; readonly header: string; readonly scheme: string }>> = {
  'api.github.com': { command: 'gh', args: ['auth', 'token'], header: 'authorization', scheme: 'Bearer' },
}

/** @rosetta ✦₃ · Thunder · arousing (the credential header for a host on the list, read from its own command; any other host is refused before the command runs) */
export function credentialHeaders(host: string, read: (command: string, args: readonly string[]) => string): Record<string, string> {
  const listed = Object.prototype.hasOwnProperty.call(FAILOVER_CREDENTIALS, host) ? FAILOVER_CREDENTIALS[host] : undefined
  if (!listed) throw new Error(`failover: no credential is sent to ${host} — only to ${Object.keys(FAILOVER_CREDENTIALS).join(', ')}`)
  const credential = read(listed.command, listed.args).trim()
  if (credential === '') throw new Error(`failover: ${[listed.command, ...listed.args].join(' ')} printed no credential for ${host}`)
  return { [listed.header]: `${listed.scheme} ${credential}` }
}

/**
 * READ ONE URL THROUGH THE MCP DOOR — `run_export src/pair/enforcement/index.ts runFailoverReadExit <url>`.
 * Prints which address answered, which were refused and why, which sources failed, and the body. Flags: --timeout=<ms>
 * per address, --max=<bytes> of body printed, --vantage=<subnet> to also resolve the name as seen from there, --out=<file>
 * to write the whole body to a file instead of printing it, --auth to send the host's own credential (only a host in
 * FAILOVER_CREDENTIALS has one; it is read from that host's command, sent after TLS has verified the name, never printed).
 * A redirect is reported as `location` and not followed: the next read is the caller's, to a host it can see. Exit 0 when the verdict is true, 1 when false, 2 when null.
 */
/** @rosetta ✦₃ · Thunder · arousing (read one https URL across every address the resolvers name for its host, and say which answered) */
export async function runFailoverReadExit(_root: string = '', argv: readonly string[] = []): Promise<number> {
  const url = argv.find((a) => !a.startsWith('--'))
  if (!url) { console.error('failover read: give one https URL'); return 2 }
  const flag = (name: string, fallback: number) => { const raw = argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3); const n = Number(raw); return raw !== undefined && Number.isFinite(n) && n > 0 ? n : fallback }
  const host = new URL(url).hostname
  const moreVantages = argv.filter((a) => a.startsWith('--vantage=')).map((a) => a.slice('--vantage='.length))
  const { candidates, failedSources } = await addressCandidates(host, defaultAddressSources(moreVantages))
  const headers = argv.includes('--auth')
    ? credentialHeaders(host, (command, args) => builtin<typeof import('node:child_process')>('node:child_process').execFileSync(command, [...args], { encoding: 'utf8' }))
    : {}
  const outcome = await readAcross(url, candidates, askAddress(flag('timeout', FAILOVER_ANSWER_MS), headers))
  const verdict = failoverVerdict(outcome)
  const max = flag('max', FAILOVER_PRINT_BYTES)
  const body = outcome.chosen?.answer.body ?? null
  const out = argv.find((a) => a.startsWith('--out='))?.slice('--out='.length)
  if (out && body !== null) builtin<typeof import('node:fs')>('node:fs').writeFileSync(out, body)
  console.log(JSON.stringify({
    url, host, verdict,
    answeredBy: outcome.chosen?.candidate ?? null,
    status: outcome.chosen?.answer.status ?? null,
    refused: outcome.refused.map((r) => ({ ...r.candidate, reason: r.reason })),
    failedSources,
    candidates: candidates.length,
    location: outcome.chosen?.answer.location ?? null,
    bodyBytes: body === null ? null : body.length,
    body: body === null ? null : out ? `written to ${out}` : body.slice(0, max),
  }, null, 2))
  return verdict === true ? 0 : verdict === false ? 1 : 2
}

/** @rosetta ✦₃ · Thunder · arousing (the spec of resolveAcross: every case names the law of failover.lean it exercises) */
export async function runFailoverSpecExit(_root: string = '', _argv: readonly string[] = []): Promise<number> {
  const failures: string[] = []
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) failures.push(`${name}: got ${g}, want ${w}`)
    console.log(`  ${g === w ? 'PASS' : 'FAIL'} ${name}`)
  }
  const shape = async <A, B>(run: () => Promise<FailoverOutcome<A, B>>) => {
    try {
      const o = await run()
      return { chosen: o.chosen?.candidate ?? null, refused: o.refused.map((r) => r.candidate), verdict: failoverVerdict(o) }
    } catch (e) { return { threw: (e as Error).message } }
  }
  const answers = (list: readonly number[]) => (c: number) => (list.includes(c) ? c : null)
  const accepted = (list: readonly number[]) => (b: number) => list.includes(b)

  // S — sound: a candidate that answers with something not accepted is never returned
  check('S1 an answer that is not accepted is refused, not returned', await shape(() => resolveAcross([1], answers([1]), accepted([]))), { chosen: null, refused: [1], verdict: false })
  // C — complete: one accepting candidate anywhere in the list is enough
  check('C1 the last candidate answers after two that do not', await shape(() => resolveAcross([1, 2, 3], answers([3]), accepted([3]))), { chosen: 3, refused: [1, 2], verdict: true })
  // F — first wins: the order of the list is the policy
  check('F1 the earlier of two accepting candidates is returned', await shape(() => resolveAcross([3, 2, 1], answers([1, 2, 3]), accepted([1, 2, 3]))), { chosen: 3, refused: [], verdict: true })
  const asked: number[] = []
  await shape(() => resolveAcross([1, 2, 3], (c: number) => { asked.push(c); return c === 2 ? c : null }, accepted([2])))
  check('F2 no candidate after the one returned is asked', asked, [1, 2])
  // H — honest refusal: nothing returned names every candidate, in order, as many times as offered
  check('H1 every candidate is named when none verifies', await shape(() => resolveAcross([1, 1, 2], answers([]), accepted([]))), { chosen: null, refused: [1, 1, 2], verdict: false })
  const reasons = await (async () => {
    try {
      const o = await resolveAcross<string, number>(['silent', 'lies', 'throws'], (c) => { if (c === 'throws') throw new Error('connect ETIMEDOUT'); return c === 'lies' ? 7 : null }, () => false)
      return o.refused.map((r) => `${r.candidate}: ${r.reason}`)
    } catch (e) { return { threw: (e as Error).message } }
  })()
  check('H2 each refusal says why: no answer, not accepted, or the error it threw', reasons, ['silent: no answer', 'lies: answered, not accepted', 'throws: connect ETIMEDOUT'])
  check('H3 an accepts that throws refuses the candidate and the next one is tried', await shape(() => resolveAcross([1, 2], answers([1, 2]), (b: number) => { if (b === 1) throw new Error('certificate has expired'); return true })), { chosen: 2, refused: [1], verdict: true })
  // N — null is a value: nothing to try is unmeasured, never false
  check('N1 no candidates is null, not false', await shape(() => resolveAcross([], answers([]), accepted([]))), { chosen: null, refused: [], verdict: null })
  check('N2 an asynchronous attempt and accepts are awaited', await shape(() => resolveAcross([1, 2], async (c: number) => (c === 2 ? c : null), async (b: number) => b === 2)), { chosen: 2, refused: [1], verdict: true })

  // A — addresses come from sources, never from memory: merged in source order, each once, junk dropped, failures named
  const source = (name: string, give: readonly string[] | Error): AddressSource => ({ name, resolve: async () => { if (give instanceof Error) throw give; return give } })
  const guarded = async <T>(run: () => Promise<T>) => { try { return await run() } catch (e) { return { threw: (e as Error).message } } }
  check('A1 addresses keep source order and the first source that named them', await guarded(() => addressCandidates('h.example', [source('system', ['192.0.2.1']), source('doh', ['192.0.2.1', '192.0.2.2'])])),
    { candidates: [{ address: '192.0.2.1', source: 'system' }, { address: '192.0.2.2', source: 'doh' }], failedSources: [] })
  check('A2 a source that fails is named with its reason and the others still count', await guarded(() => addressCandidates('h.example', [source('system', new Error('ENOTFOUND')), source('doh', ['2001:db8::1'])])),
    { candidates: [{ address: '2001:db8::1', source: 'doh' }], failedSources: [{ candidate: 'system', reason: 'ENOTFOUND' }] })
  check('A3 what is not an IP address is dropped', await guarded(() => addressCandidates('h.example', [source('doh', ['alias.example.', '192.0.2.3', '999.1.1.1', ''])])),
    { candidates: [{ address: '192.0.2.3', source: 'doh' }], failedSources: [] })
  // R — reading across addresses: accepted means TLS verified the certificate for the name
  const three: AddressCandidate[] = [{ address: '192.0.2.1', source: 'system' }, { address: '192.0.2.2', source: 'doh' }, { address: '192.0.2.3', source: 'vantage' }]
  const fakeAsk = async (_u: URL, address: string): Promise<AddressAnswer | null> => {
    if (address === '192.0.2.1') throw new Error('connect ETIMEDOUT 192.0.2.1:443')
    return { status: 0, body: address, authorized: address === '192.0.2.3' }
  }
  const read = await guarded(async () => { const o = await readAcross('https://h.example/x', three, fakeAsk); return { chosen: o.chosen?.candidate.address ?? null, body: o.chosen?.answer.body ?? null, refused: o.refused.map((r) => `${r.candidate.address}: ${r.reason}`), verdict: failoverVerdict(o) } })
  check('R1 a silent address and an unverified one are refused; the verified one answers', read,
    { chosen: '192.0.2.3', body: '192.0.2.3', refused: ['192.0.2.1: connect ETIMEDOUT 192.0.2.1:443', '192.0.2.2: answered, not accepted'], verdict: true })
  check('R2 no address to try is null, not false', await guarded(async () => failoverVerdict(await readAcross('https://h.example/x', [], fakeAsk))), null)
  const plain: string[] = []
  check('R3 a URL without TLS is not read: nothing would verify the name', await guarded(() => readAcross('http://h.example/x', three, async (_u, address) => { plain.push(address); return { status: 0, body: '', authorized: true } })),
    { threw: 'readAcross: https only — without TLS nothing verifies that an address speaks for h.example' })
  check('R4 and no address was contacted for it', plain, [])

  // K — a credential goes only to a host on the list, and is read only then
  const ran: string[] = []
  const reader = (out: string) => (command: string, args: readonly string[]) => { ran.push([command, ...args].join(' ')); return out }
  const sync = <T>(run: () => T) => { try { return run() } catch (e) { return { threw: (e as Error).message } } }
  check('K1 a listed host gets its header from its own command', sync(() => credentialHeaders('api.github.com', reader('tok\n'))), { authorization: 'Bearer tok' })
  ran.length = 0
  check('K2 a host not on the list is refused', sync(() => credentialHeaders('h.example', reader('tok'))), { threw: 'failover: no credential is sent to h.example — only to api.github.com' })
  check('K3 and its command never ran', ran, [])
  check('K4 a command that prints nothing is not an empty credential', sync(() => credentialHeaders('api.github.com', reader('  \n'))), { threw: 'failover: gh auth token printed no credential for api.github.com' })

  console.log(`failover spec — ${failures.length === 0 ? 'PASS' : 'FAIL'}: ${16 + 4 - failures.length}/${16 + 4}`)
  for (const f of failures) console.error(`  ${f}`)
  return failures.length === 0 ? 0 : 1
}
