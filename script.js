(function () {
  "use strict";

  const demos = [
    {
      src: "assets/m1_scatter_animation.gif",
      kind: "Animation",
      title: "A-8: wavepacket scattering off a Dirac monopole",
      caption: "A 3D complex wavepacket scattering off an n_D = 5 Dirac monopole in the canonical A-8 run.",
      alt: "Animation of a 3D complex wavepacket scattering off a Dirac monopole"
    },
    {
      src: "assets/fig3d_07_dirac_monopole_2i.png",
      kind: "3D",
      title: "Dirac monopole in the 2I quasicrystal",
      caption: "A monopole configuration on the icosahedral 2I structure.",
      alt: "Dirac monopole in the 2I quasicrystal"
    },
    {
      src: "assets/fig3d_10_spin2_gw_wavepacket.png",
      kind: "3D",
      title: "Spin-2 wavepacket",
      caption: "Linearized 5V spin-2 tensor wavepacket (h+ / h×) on the D6 quasicrystal, showing 45° helicity rotation.",
      alt: "Linearized spin-2 tensor wavepacket on the D6 quasicrystal"
    },
    {
      src: "assets/fig3d_04_self_gravity_boson_star.png",
      kind: "3D",
      title: "Self-gravity boson star",
      caption: "A self-gravitating boson star in curved spacetime.",
      alt: "Self-gravity boson star and curved spacetime"
    },
    {
      src: "assets/fig2d_02_spectral_dimension_flow.png",
      kind: "2D",
      title: "Spectral-dimension flow",
      caption: "Spectral dimension flowing from 4 → 6.32 → 0 across energy scales, from stored canonical tables.",
      alt: "Spectral-dimension flow"
    }
  ];

  const demoImage = document.getElementById("demo-image");
  const demoLink = document.getElementById("demo-link");
  const demoOpen = document.getElementById("demo-open");
  const demoKind = document.getElementById("demo-kind");
  const demoTitle = document.getElementById("demo-title");
  const demoCaption = document.getElementById("demo-caption-text");
  const demoTabs = Array.from(document.querySelectorAll("[data-demo]"));

  function setDemo(index) {
    const item = demos[index];
    if (!item) {
      return;
    }

    if (demoImage) {
      demoImage.src = item.src;
      demoImage.alt = item.alt;
    }
    if (demoLink) {
      demoLink.href = item.src;
    }
    if (demoOpen) {
      demoOpen.href = item.src;
    }
    if (demoKind) {
      demoKind.textContent = item.kind;
    }
    if (demoTitle) {
      demoTitle.textContent = item.title;
    }
    if (demoCaption) {
      demoCaption.textContent = item.caption;
    }

    demoTabs.forEach(function (tab) {
      const active = tab.getAttribute("data-demo") === String(index);
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  demoTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setDemo(Number(tab.getAttribute("data-demo")));
    });
  });

  const platformTabs = Array.from(document.querySelectorAll("[data-platform]"));
  const platformPanels = Array.from(document.querySelectorAll("[data-platform-panel]"));

  function showPlatform(platform) {
    platformTabs.forEach(function (tab) {
      const active = tab.getAttribute("data-platform") === platform;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    platformPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-platform-panel") !== platform;
    });
  }

  platformTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showPlatform(tab.getAttribute("data-platform"));
    });
  });

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const plates = Array.from(document.querySelectorAll("#gallery-grid .plate"));
  const galleryCount = document.getElementById("gallery-count");

  function applyFilter(filter) {
    let shown = 0;

    plates.forEach(function (plate) {
      const visible = filter === "all" || plate.getAttribute("data-kind") === filter;
      plate.hidden = !visible;
      if (visible) {
        shown += 1;
      }
    });

    filterButtons.forEach(function (button) {
      const active = button.getAttribute("data-filter") === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (galleryCount) {
      galleryCount.textContent = shown + (shown === 1 ? " item" : " items");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"));
    });
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();

    if (!copied) {
      throw new Error("copy failed");
    }
  }

  const copyButtons = Array.from(document.querySelectorAll("[data-copy-target]"));

  copyButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      const targetId = button.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) {
        return;
      }

      const originalLabel = button.textContent;
      try {
        await copyText(target.textContent);
        button.textContent = "Copied";
      } catch (error) {
        button.textContent = "Copy failed";
      }

      if (button._copyResetTimer) {
        window.clearTimeout(button._copyResetTimer);
      }
      button._copyResetTimer = window.setTimeout(function () {
        button.textContent = originalLabel;
      }, 1600);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxRaw = document.getElementById("lightbox-raw");
  const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;

  if (lightbox && lightboxImage && lightboxTitle && lightboxRaw && typeof lightbox.showModal === "function") {
    const galleryLinks = Array.from(document.querySelectorAll("#gallery-grid .plate > a"));

    galleryLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }

        const image = link.querySelector("img");
        const figure = link.closest(".plate");
        const caption = figure ? figure.querySelector("figcaption") : null;
        if (!image) {
          return;
        }

        event.preventDefault();
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "";
        lightboxTitle.textContent = caption ? caption.textContent.trim() : (image.alt || "Image");
        lightboxRaw.href = link.href;
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }
})();
