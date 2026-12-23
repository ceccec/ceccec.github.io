
namespace Config

/-- The Payload plugins the connector expects to find mounted. -/
def officialPlugins : List String :=
  [ "@payloadcms/plugin-ecommerce", "@payloadcms/plugin-mcp", "@payloadcms/plugin-multi-tenant"
  , "@payloadcms/plugin-search", "@payloadcms/plugin-import-export", "@payloadcms/plugin-form-builder"
  , "@payloadcms/plugin-seo", "@payloadcms/plugin-nested-docs", "@payloadcms/plugin-redirects" ]


end Config
