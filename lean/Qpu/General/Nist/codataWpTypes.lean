
namespace Nist

/-- Complete deduplicated list of all 13 live WordPress REST API v2 resource types exposed by https://codata.org/wp-json/wp/v2/types. -/
def codataWpTypes : List String :=
  [ "post"
  , "page"
  , "attachment"
  , "nav_menu_item"
  , "wp_block"
  , "wp_template"
  , "wp_template_part"
  , "wp_global_styles"
  , "wp_navigation"
  , "wp_font_family"
  , "wp_font_face"
  , "project"
  , "glossary" ]


end Nist
