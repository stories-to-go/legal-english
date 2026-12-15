(function () {
  "use strict";

  function sendEvent(name, parameters) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, parameters);
  }

  function linkText(link) {
    return (link.textContent || link.getAttribute("aria-label") || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100);
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest("a[href]");
      if (!link) return;

      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (_error) {
        return;
      }

      var common = {
        link_url: url.href,
        link_text: linkText(link),
        page_location: window.location.href,
        transport_type: "beacon"
      };

      if (/\.pdf$/i.test(url.pathname)) {
        sendEvent("study_material_open", Object.assign({}, common, {
          file_name: decodeURIComponent(url.pathname.split("/").pop() || ""),
          file_extension: "pdf"
        }));
        return;
      }

      var host = url.hostname.replace(/^www\./, "").toLowerCase();
      var isYouTube = host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtu.be";
      var isBilibili = host === "bilibili.com" || host.endsWith(".bilibili.com");
      if (isYouTube || isBilibili) {
        sendEvent("video_open", Object.assign({}, common, {
          video_platform: isBilibili ? "Bilibili" : "YouTube"
        }));
      }
    },
    true
  );
})();
