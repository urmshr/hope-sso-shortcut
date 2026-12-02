(() => {
  const selectingRole = location.pathname === "/local/hope/login.php";
  const selector = selectingRole
    ? 'a[href*="auth/saml2/login.php"]'
    : ".usermenu .login a[href]";

  function clickMatchingLink() {
    for (const link of document.querySelectorAll(selector)) {
      if (link.origin !== location.origin) continue;

      const label = link.textContent.trim();
      const matches = selectingRole
        ? link.pathname === "/auth/saml2/login.php" &&
          label.includes("未来大の学生・教職員")
        : label === "ログイン";
      if (matches) {
        link.click();
        return true;
      }
    }
    return false;
  }

  if (clickMatchingLink()) return;

  // Wait up to 10 seconds for HOPE to render the link.
  const observer = new MutationObserver(() => {
    if (clickMatchingLink()) {
      observer.disconnect();
      clearTimeout(timeout);
    }
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  const timeout = setTimeout(() => observer.disconnect(), 10_000);
})();
