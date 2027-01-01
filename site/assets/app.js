(() => {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector(".menu-toggle");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll(".doc-section")];
  const search = document.querySelector("#search");
  const status = document.querySelector(".search-status");
  toggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.forEach((link) => link.addEventListener("click", () => {
    sidebar.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    links.forEach((link) => {
      const section = document.getElementById(link.hash.slice(1));
      const text = (link.textContent + " " + (section?.dataset.search || "")).toLowerCase();
      const visible = !query || text.includes(query);
      link.hidden = !visible;
      if (visible) matches++;
    });
    document.querySelectorAll(".nav-title").forEach((title) => {
      let next = title.nextElementSibling;
      let visible = false;
      while (next && !next.classList.contains("nav-title")) {
        if (next.classList.contains("nav-link") && !next.hidden) visible = true;
        next = next.nextElementSibling;
      }
      title.hidden = !visible;
    });
    status.textContent = query ? `${matches} section${matches === 1 ? "" : "s"} found` : "";
  });
  search.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const first = links.find((link) => !link.hidden);
      if (first) { first.click(); search.blur(); }
    }
    if (event.key === "Escape") { search.value = ""; search.dispatchEvent(new Event("input")); search.blur(); }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      event.preventDefault();
      if (getComputedStyle(toggle).display !== "none") {
        sidebar.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
      search.focus();
    }
  });
  document.querySelectorAll("pre").forEach((block) => {
    const code = block.querySelector("code");
    if (!code) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy unavailable";
      }
      setTimeout(() => { button.textContent = "Copy"; }, 2000);
    });
    block.append(button);
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => {
        const active = link.hash === `#${visible.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-80px 0px -65% 0px", threshold: [0, 0.1, 0.25] });
    sections.forEach((section) => observer.observe(section));
  }
})();
