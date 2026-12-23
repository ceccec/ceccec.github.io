<script setup lang="ts">
// ☶ Gèn · Mountain — one page per kernel-checked theorem. THIN shell: every field is read from the
// sealed .lean sources through leanPageRows; nothing is authored here. The page exists so a per-theorem
// Zenodo deposit has a landing page that resolves, and so a reader arriving from a search engine meets
// the proposition, what proves it, what it does NOT claim, and where the source is — in that order.
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { leanLedgerEntry, type LeanPageRow } from '../../../src/pair/formal/proofs/index.ts'
import { toGlagolitic, leanPostLink, leanFeedLink } from '../../../src/quantum/heaven/library/index.ts'
// THE POST'S OWN ROW ARRIVES IN ITS ROUTE PARAMS (leanPagePaths), with its siblings' titles — computed at build from the
// .lean sources. Importing lean-corpus.json here shipped all 589 rows to every post (311 KB); a post needs one.

const REPO = 'https://github.com/ceccec/ceccec.github.io/blob/main'
const DOI = '10.5281/zenodo.21787144'
const ORCID = '0009-0000-7312-9778'

const route = useRoute()
// THE LOCALE IS READ FROM THE URL: /gla/lean/<slug> is the same post in Glagolitic script (toGlagolitic); there are no
// Bulgarian posts. The proposition and the tactic stay exactly as the kernel checked them.
const locale = computed<'en' | 'bg' | 'gla'>(() => (/^\/bg\//.test(route.path) ? 'bg' : /^\/gla\//.test(route.path) ? 'gla' : 'en'))
const tr = (text: string) => (locale.value === 'gla' ? toGlagolitic(text) : text)
const { params, site } = useData()
const rows = computed<LeanPageRow[]>(() => (params.value?.row ? [params.value.row as LeanPageRow] : []))
const siblings = (_row: LeanPageRow) => (params.value?.siblings ?? []) as { slug: string; title: string }[]
// THE STANDARDS THE TREE IS MEASURED AGAINST, served by the qpu `attest` door and sealed under its sha384
// (standards:fetch). Each link is the door's own address under the door's own name — nothing is worded here.
const standards = () => (params.value?.standards ?? []) as { id: string; name: string; url: string; measured: string }[]
// THE SECTION HEADINGS ARE NOT WRITTEN HERE. The author's rule of 2026-12-23: prose comes from its first
// source with no free variation, and these three headings were mine — 'Computes with', 'Measured against',
// 'All machine-checked theorems'. No door serves a heading (qpu's prose door answers about params and Hz;
// attest serves names and addresses only), so none is invented in its place: the relation section is named
// by the field the data itself carries, the standards section by the door that served them as the seal
// records it, and the feed link by the site's own title.
const standardsDoor = () => String(params.value?.standardsDoor ?? '')
</script>

<template>
  <article v-for="row in rows" :key="row.slug" class="lean-paper">
    <h1>{{ tr(row.title) }}</h1>
    <p class="tags"><a v-for="tag in row.tags" :key="tag" class="tag" :href="withBase(`${leanFeedLink(locale)}?tag=${encodeURIComponent(tag)}`)">{{ tag }}</a></p>

    <!-- THE CLAIM FIRST. A reader must know what this does and does not assert before the mathematics,
         not after it — the same order the Zenodo abstract uses. -->
    <p class="claim">
      <strong>MACHINE-CHECKED FORMALISATION.</strong> Checked by the Lean&nbsp;4 kernel<template v-if="row.axioms && row.axioms.length === 0"> and depending on <strong>no axiom</strong></template><template v-else> and resting on <strong>no axiom beyond <code>propext</code> and <code>Quot.sound</code></strong></template>. It is dated and
      citable. Whether its deposit is a <strong>novelty claim</strong> is decided by the prior-art ledger, not declared here: where earlier work is on record it is cited below and the deposit is <strong>not</strong> a novelty claim; otherwise the dated expression is claimed, which ISO&nbsp;26324 permits.
    </p>

    <p v-if="row.doc" class="doc">{{ tr(row.doc) }}</p>

    <!-- THE REGISTRY, FOLDED IN: the registry rows this theorem decides (LEAN_SEALED_REGISTRY). The registry has no pages
         of its own; a row the kernel decides lives here, on the theorem that decides it. -->
    <template v-if="row.seals.length">
      <h2>{{ tr('Registry rows this theorem decides') }}</h2>
      <ul class="seals"><li v-for="s in row.seals" :key="s">{{ tr(s) }}</li></ul>
    </template>

    <h2>Proposition</h2>
    <pre class="proposition ich-scroll-x"><code>{{ row.proposition }}</code></pre>

    <h2>Proof</h2>
    <p>
      By <code>{{ row.tactic }}</code> in
      <a :href="`${REPO}/${row.sourcePath}`" rel="noopener">{{ row.file }}</a>.
      Checked by the Lean kernel<template v-if="!row.axioms">; what it rests on is not recorded here — <code>npm run verify:lean</code> reports it</template>.
    </p>
    <!-- THE LEDGER: debit the theorem, credit what it rests on. Every theorem has both entries; one that names no axiom
         is credited to the kernel. Each credit carries Lean's own statement of it and what it means. -->
    <dl v-if="row.axioms" class="ledger">
      <dt>Debit</dt>
      <dd><code>{{ row.name }}</code> — this theorem</dd>
      <dt>Credit</dt>
      <dd v-for="a in leanLedgerEntry(row.axioms).credit" :key="a.name">
        <code>{{ a.name }}</code> : <code class="ledger__statement">{{ a.statement }}</code> — {{ a.meaning }}
      </dd>
    </dl>

    <h2>Sources and identifiers</h2>
    <ul class="ids">
      <li>Lean source · <a :href="`${REPO}/${row.sourcePath}`" rel="noopener">{{ row.sourcePath }}</a></li>
      <li>Typeset paper · <a :href="`${REPO}/${row.texPath}`" rel="noopener">{{ row.texPath }}</a></li>
      <li>Repository deposit · <a :href="`https://doi.org/${DOI}`" rel="noopener">doi:{{ DOI }}</a></li>
      <li>Author · <a :href="`https://orcid.org/${ORCID}`" rel="noopener">ORCID {{ ORCID }}</a></li>
      <li v-if="row.depositId">Deposit record · <code>{{ row.depositId }}</code></li>
    </ul>

    <h2 v-if="siblings(row).length">Proved in the same file</h2>
    <ul v-if="siblings(row).length" class="siblings">
      <li v-for="s in siblings(row)" :key="s.slug">
        <a :href="withBase(leanPostLink(s.slug, locale))">{{ tr(s.title) }}</a>
      </li>
    </ul>

    <!-- THE RELATIONS AS REAL LINKS (owner, on the call of 2026-12-23: tie the site together with the Lean
         relations as real links, for full SEO coverage). Each one is a theorem this one computes with, named
         by the axiom key both carry, and the link's text is the TARGET'S OWN Lean prose — no wording is
         composed here, because the meaning comes from Lean and takes no free variation. -->
    <h2 v-if="row.relations.length"><code>relations</code></h2>
    <ul v-if="row.relations.length" class="relations">
      <li v-for="rel in row.relations" :key="rel.slug">
        <a :href="withBase(leanPostLink(rel.slug, locale))">{{ tr(rel.title) }}</a>
        <span class="relations__via"> · <code>{{ rel.via }}</code></span>
      </li>
    </ul>

    <h2 v-if="standards().length"><code>{{ standardsDoor() }}</code></h2>
    <ul v-if="standards().length" class="standards">
      <li v-for="s in standards()" :key="s.id">
        <a :href="s.url" rel="noopener nofollow">{{ s.name }}</a>
      </li>
    </ul>

        <p class="all"><a :href="withBase(leanFeedLink(locale))">{{ site.value.title }}</a></p>
  </article>
</template>

<style scoped>
.lean-paper { max-width: calc(1rem * (54 - 8)); }
.ledger { display: grid; grid-template-columns: max-content 1fr; gap: var(--ich-sp2) var(--ich-sp4); margin: var(--ich-sp4) 0; padding: var(--ich-sp4); border: 1px solid var(--vp-c-divider); border-radius: var(--ich-radius); }
.ledger dt { font-weight: var(--ich-weight-semibold); }
.ledger dd { grid-column: 2; margin: 0; }
.ledger__statement { white-space: normal; }
.relations__via { color: var(--vp-c-text-2); }
.claim { border-left: var(--ich-border-3) solid var(--vp-c-brand-1); padding: var(--ich-sp6) var(--ich-sp8); background: var(--vp-c-bg-soft); }
/* line-height inherits from the theme: a typed 1.9 here is a literal the crack ledger counts, and
   the site already has one reading rhythm — a component should not invent a second. */
.ids, .siblings { line-height: inherit; }
.all { margin-top: var(--ich-sp16); }
.tags { display: flex; flex-wrap: wrap; gap: var(--ich-sp2); }
.tag { padding: 0 var(--ich-sp2); border: 1px solid var(--vp-c-divider); border-radius: var(--ich-radius); text-decoration: none; }
</style>
