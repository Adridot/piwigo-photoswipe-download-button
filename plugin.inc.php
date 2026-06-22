<?php

function psdownload_add_assets() {
  $plugin_path = get_root_url().'plugins/'.PHOTOSWIPE_DOWNLOAD_ID;

  echo "\n<!-- PhotoSwipe Download Button plugin -->\n";
  echo '<script type="text/javascript">';
  echo 'var psdownloadLang = ' . json_encode(array(
    'downloadButtonTitle' => l10n('Download button tooltip'),
    'downloadAlert'       => l10n('No image selected'),
  ), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . ';';
  echo '</script>';
  echo '<script type="text/javascript" src="'.$plugin_path.'/photoswipe_download.js"></script>'."\n";
  echo '<link rel="stylesheet" type="text/css" href="'.$plugin_path.'/photoswipe_download.css" />'."\n";
}