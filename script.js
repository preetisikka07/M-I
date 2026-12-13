document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  // Paste your free Web3Forms access key here to receive emails directly without a backend:
  const WEB3FORMS_ACCESS_KEY = "";

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone") ? document.getElementById("phone").value.trim() : "";
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email, and requirement.";
        formStatus.style.color = "#dc2626";
        return;
      }

      if (WEB3FORMS_ACCESS_KEY) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `New Inquiry from ${name} — Micron Industrial Fabrics`,
              name,
              email,
              phone,
              message
            })
          });
          const data = await res.json();
          if (data.success) {
            formStatus.textContent = "Thank you! Your inquiry has been sent to our team.";
            formStatus.style.color = "#16a34a";
            contactForm.reset();
          } else {
            throw new Error(data.message || "Submission failed");
          }
        } catch (err) {
          formStatus.textContent = "Could not send automatically. Please email sales@micronindustrialfabrics.com.";
          formStatus.style.color = "#dc2626";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      } else {
        const subject = encodeURIComponent(`Filtration Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone/Company: ${phone}\n\nRequirement:\n${message}`);
        window.location.href = `mailto:sales@micronindustrialfabrics.com?subject=${subject}&body=${body}`;
        formStatus.textContent = "Opening your email client to send the inquiry to sales@micronindustrialfabrics.com.";
        formStatus.style.color = "#0284c7";
        contactForm.reset();
      }
    });
  }

  // Interactive Applications Explorer
  const appTabs = document.querySelectorAll(".app-tab");
  if (appTabs.length) {
    const industryData = {
      pharma: {
        title: "Pharmaceuticals & APIs",
        image: "assets/images/app-pharma.jpg",
        desc: "High-purity, lint-free filtration media engineered for sterile processing, API recovery, and fluid bed drying.",
        items: [
          "Fluid Bed Dryer (F.B.D.) Bags",
          "Centrifuge Filter Press (C.F.)",
          "Sparkler Pads & Paper Filter Pads",
          "Anti-Static & PTFE / Polypropylene Fabrics"
        ]
      },
      chemicals: {
        title: "Chemicals & Petrochemicals",
        image: "assets/images/app-chemicals.jpg",
        desc: "Chemically resistant filter cloths built to withstand aggressive acids, alkalis, and solvents.",
        items: [
          "Ryton (Polyphenylene Sulphide) & PTFE",
          "Polypropylene & HDPE Chemical Filter Cloths",
          "Candle Filters & Basket Filters",
          "Centrifuge & Filter Press Cloths"
        ]
      },
      cement: {
        title: "Cement & Minerals",
        image: "assets/images/app-cement.jpg",
        desc: "Heavy-duty, high-temperature dust collection and particulate separation for kilns and grinding mills.",
        items: [
          "Nomex & Glass Fiber High-Temp Fabrics",
          "Dust Collector Bags & Spiral Filters",
          "Woven & Non-Woven Needle Felts",
          "Anti-Static Filter Media"
        ]
      },
      food: {
        title: "Food & Beverage",
        image: "assets/images/app-food.jpg",
        desc: "Precision-woven monofilament and multifilament media for clarification, sieving, and hygienic liquid filtration.",
        items: [
          "Bolting Cloth & Monofilament Fabrics",
          "Sparkler Pads & Activated Carbon Filter Pads",
          "Nylon & Polyester Filter Cloths",
          "Paper Filter Pads"
        ]
      },
      power: {
        title: "Power & Energy",
        image: "assets/images/app-power.jpg",
        desc: "Reliable flue-gas and thermal filtration solutions engineered for continuous high-temperature operation.",
        items: [
          "Glass Fiber & Nomex Filter Bags",
          "Ryton (PPS) & PTFE Fabrics",
          "Dust Collectors",
          "High-Durability Non-Woven Felts"
        ]
      },
      water: {
        title: "Water & Effluent Treatment",
        image: "assets/images/app-water.jpg",
        desc: "High-flow dewatering and solid-liquid separation fabrics for municipal and industrial ETP plants.",
        items: [
          "Polypropylene & Polyester Filter Press Cloths",
          "Multifilament & Monofilament Fabrics",
          "Basket Filters & Candle Filters",
          "Activated Carbon Filter Pads"
        ]
      }
    };

    const appImage = document.getElementById("appImage");
    const appBadge = document.getElementById("appBadge");
    const appTitle = document.getElementById("appTitle");
    const appDesc = document.getElementById("appDesc");
    const appList = document.getElementById("appList");
    const appCta = document.getElementById("appCta");

    appTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        appTabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        const data = industryData[tab.dataset.industry];
        if (!data) return;
        if (appImage) {
          appImage.src = data.image;
          appImage.alt = `${data.title} Filtration`;
        }
        appBadge.textContent = data.title;
        appTitle.textContent = data.title;
        appDesc.textContent = data.desc;
        appList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
        appCta.textContent = `Request Quote for ${data.title.split(" &")[0]}`;
      });
    });
  }
});
