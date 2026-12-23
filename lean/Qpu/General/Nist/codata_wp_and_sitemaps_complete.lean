
namespace Nist

/-- All 13 https://codata.org WP REST API types and 4 Yoast sitemap shards are distinct and complete. -/
theorem codata_wp_and_sitemaps_complete :
    codataWpTypes.length = 13 ∧ codataSitemapShards.length = 4 ∧
    codataWpTypes.Nodup ∧ codataSitemapShards.Nodup := by decide +kernel

end Nist
