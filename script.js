(function () {
  "use strict";

  const demos = [
    {
      video: "assets/videos/a8-monopole-scatter.mp4",
      poster: "assets/videos/a8-monopole-scatter-poster.png",
      kind: "Time evolution",
      title: "A-8: wavepacket scattering off a Dirac monopole",
      caption: "A 3D complex wavepacket scattering off an n_D = 5 Dirac monopole. 41 per-step samples from the 40-step A-8 run.",
      alt: "A-8 wavepacket scattering video"
    },
    {
      video: "assets/videos/c3-orbital-turntable.mp4",
      poster: "assets/fig3d_02_d6_3d_orbital.png",
      kind: "3D turntable",
      title: "D6 quasicrystal 3d orbital",
      caption: "360° turntable of the stored c3.vtu snapshot (not time evolution).",
      alt: "D6 quasicrystal 3d orbital turntable video"
    },
    {
      video: "assets/videos/m2-hedgehog-turntable.mp4",
      poster: "assets/fig3d_08_su2_hedgehog_monopole.png",
      kind: "3D turntable",
      title: "SU(2) hedgehog monopole",
      caption: "360° turntable of the stored m2_hedgehog.vtu snapshot (not time evolution).",
      alt: "SU(2) hedgehog monopole turntable video"
    },
    {
      video: "assets/videos/qg2b-spin2-turntable.mp4",
      poster: "assets/fig3d_10_spin2_gw_wavepacket.png",
      kind: "3D turntable",
      title: "Spin-2 gravitational wave packet",
      caption: "360° turntable of the stored qg2b_gw_wavepacket.vtu snapshot (not time evolution).",
      alt: "Spin-2 gravitational wavepacket turntable video"
    },
    {
      video: "assets/videos/w8-bubble-turntable.mp4",
      poster: "assets/fig3d_12_electroweak_bubble_d6.png",
      kind: "3D turntable",
      title: "Constrained 3D electroweak bubble",
      caption: "360° turntable of the stored w8_fopt_bubble_d6.vtu snapshot (not time evolution).",
      alt: "Constrained 3D electroweak bubble turntable video"
    }
  ];

  const demoVideo = document.getElementById("demo-video");
  const demoSource = document.getElementById("demo-source");
  const demoOpen = document.getElementById("demo-open");
  const demoKind = document.getElementById("demo-kind");
  const demoTitle = document.getElementById("demo-title");
  const demoCaption = document.getElementById("demo-caption-text");
  const demoTabs = Array.from(document.querySelectorAll("[data-demo]"));
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  if (reduceMotion && demoVideo) {
    demoVideo.removeAttribute("autoplay");
    demoVideo.pause();
  }

  function setDemo(index) {
    const item = demos[index];
    if (!item) {
      return;
    }

    if (demoVideo) {
      const changed = demoVideo.getAttribute("data-demo-src") !== item.video;
      if (changed) {
        if (demoSource) {
          demoSource.src = item.video;
        } else {
          demoVideo.src = item.video;
        }
        demoVideo.poster = item.poster;
        demoVideo.setAttribute("aria-label", item.alt);
        demoVideo.setAttribute("data-demo-src", item.video);
        demoVideo.load();
      }
      if (!reduceMotion) {
        const playPromise = demoVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }
    if (demoOpen) {
      demoOpen.href = item.video;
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
