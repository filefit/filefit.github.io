// Anonymous page-view counter for the FileFit website (guide and info pages only; never the tool page or the extension).
// Sends only the page path and the referring site's name. No cookies; the server stores no IP address.
// Owner: open any page with ?me=1 once to stop counting your own visits (?me=0 to undo).
(function () {
  var URL_ = "https://aq5xqqniihu4drtmmgrdvfeb6y0vkhoc.lambda-url.ap-southeast-2.on.aws/";
  try {
    var q = new URLSearchParams(location.search);
    if (q.get("me") === "1") localStorage.setItem("ff-me", "1");
    if (q.get("me") === "0") localStorage.removeItem("ff-me");
    if (URL_.indexOf("https://") !== 0 || navigator.webdriver || localStorage.getItem("ff-me")) return;
    var ref = "";
    if (document.referrer) { var u = new URL(document.referrer); if (u.host !== location.host) ref = u.hostname; }
    fetch(URL_, { method: "POST", body: JSON.stringify({ p: location.pathname, r: ref }), keepalive: true }).catch(function () {});
  } catch (e) { /* storage blocked or old browser: skip */ }
})();
