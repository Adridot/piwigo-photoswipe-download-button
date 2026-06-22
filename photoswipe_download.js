// Targets PhotoSwipe v4 static markup (.pswp__top-bar / .pswp__caption). If those nodes are
// absent (e.g. a theme using PhotoSwipe v5's dynamic DOM), injectDownloadButton() returns early
// and the plugin silently does nothing. Tested with the bootstrap_darkroom theme on Piwigo 16.
document.addEventListener('DOMContentLoaded', function() {

  function injectDownloadButton() {
    var topBar = document.querySelector('.pswp__top-bar');
    if (!topBar) {
      return;
    }
    if (document.querySelector('.my-download-button')) {
      return;
    }
    var downloadBtn = document.createElement('button');
    downloadBtn.className = 'my-download-button pswp__button';
    downloadBtn.title = psdownloadLang.downloadButtonTitle;
    downloadBtn.setAttribute('aria-label', psdownloadLang.downloadButtonTitle);
    downloadBtn.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i>';
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();
      var url = downloadBtn.getAttribute('data-download-url');
      if (url) {
        download(url)
      } else {
        alert(psdownloadLang.downloadAlert);
      }
    });
    var fullscreenBtn = document.querySelector('.pswp__button--fs');
    if (fullscreenBtn && fullscreenBtn.nextSibling) {
      topBar.insertBefore(downloadBtn, fullscreenBtn.nextSibling);
    } else {
      topBar.appendChild(downloadBtn);
    }
  }

  function download(url) {
    const a = document.createElement('a')
    a.href = url
    a.download = url.split('/').pop()
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  function updateDownloadUrl() {
    var linkElem = document.querySelector('.pswp__caption:not(.pswp__caption--fake) > .pswp__caption__center a');
    if (!linkElem || !linkElem.href) {
      return;
    }
    var match = linkElem.href.match(/picture\.php\?\/(\d+)(?:\/|$)/);
    if (match && match[1]) {
      var imageId = match[1];
      var downloadUrl = 'action.php?id=' + imageId + '&part=e&download';
      var downloadBtn = document.querySelector('.my-download-button');
      if (downloadBtn) {
        downloadBtn.setAttribute('data-download-url', downloadUrl);
      }
    } else {
      var downloadBtn = document.querySelector('.my-download-button');
      if (downloadBtn) {
        downloadBtn.removeAttribute('data-download-url');
      }
    }
  }

  function setupObserver() {
    var captionCenter = document.querySelector('.pswp__caption:not(.pswp__caption--fake) > .pswp__caption__center');
    if (!captionCenter) {
      return;
    }
    var observer = new MutationObserver(function(mutationsList, observer) {
      updateDownloadUrl();
    });
    observer.observe(captionCenter, { childList: true, subtree: true });
    updateDownloadUrl(); // capture the current slide's URL without waiting for a mutation
  }

  injectDownloadButton();
  setupObserver();
});