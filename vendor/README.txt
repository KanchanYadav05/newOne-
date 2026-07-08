This project currently loads FontAwesome from a CDN:
  https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css

That's unchanged from your original design (functionality preserved as-is).
If you'd rather self-host it (recommended for production/offline builds),
download the FontAwesome "Free" webfonts package and place it in this
/vendor folder, then swap the CDN <link> tag in each page's <head> for a
local path, e.g.:
  <link rel="stylesheet" href="vendor/fontawesome/css/all.min.css" />
