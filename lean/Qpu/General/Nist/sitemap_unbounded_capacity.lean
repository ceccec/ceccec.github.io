import Qpu.General.Nist.sitemapShardCount
import Qpu.General.Nist.sitemapUrlsPerShard

namespace Nist

theorem sitemap_unbounded_capacity :
    sitemapShardCount = 55 ∧ sitemapUrlsPerShard = 2000 ∧
    sitemapShardCount * sitemapUrlsPerShard = 110000 := by decide +kernel

end Nist
