(function () {
  var root = document.documentElement;
  if (!root.classList.contains("shop-enter")) return;

  var splash = document.querySelector(".splash");
  var done = false;

  function finish() {
    if (done) return;
    done = true;
    root.classList.remove("shop-enter");
    if (splash) splash.remove();
    if (location.search.indexOf("enter=1") !== -1) {
      history.replaceState(null, "", location.pathname);
    }
  }

  if (splash) {
    splash.addEventListener("animationend", function (event) {
      if (event.animationName === "splash-out") finish();
    });
    splash.addEventListener("click", finish);
  }
  window.setTimeout(finish, 2500);
})();
