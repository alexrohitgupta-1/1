(() => {
  "use strict";
  const filterButtons = document.querySelectorAll(".filter-btn");
  const tools = document.querySelectorAll(".tool-item");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let count = 0;
      tools.forEach(tool => {
        tool.hidden = filter !== "all" && tool.dataset.category !== filter;
        if (!tool.hidden) count++;
      });
      document.getElementById("filterStatus").textContent = "Showing " + count + " tools.";
    });
  });
  const nav = document.getElementById("mainNav");
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    if (nav.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(nav, {toggle:false}).hide();
    }
  }));
  const links = [...document.querySelectorAll(".navbar-nav .nav-link")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            const active = link.hash === "#" + entry.target.id;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-15% 0px -65% 0px" });
    links.forEach(link => {
      const section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    });
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();

(() => {
  "use strict";
  const form=document.getElementById("briefForm"), output=document.getElementById("briefOutput"), status=document.getElementById("briefStatus");
  if (!form || !output || !status) return;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name=document.getElementById("briefName").value.trim();
    const service=document.getElementById("briefService").value;
    const details=document.getElementById("briefDetails").value.trim();
    if (!name || !service || !details) {status.textContent="Please enter your name, service and project details.";return;}
    output.value="Hello Alex,\n\nMy name is "+name+".\nI would like to discuss: "+service+".\n\nProject requirements:\n"+details+"\n\nThank you.";
    output.hidden=false;
    try{
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output.value);
      status.textContent="Project brief copied. Open the contact page and paste it into your message.";
    }catch{
      output.focus();output.select();
      status.textContent="Your brief is ready below. Select and copy it, then paste it into the RankForge contact page.";
    }
  });
})();
