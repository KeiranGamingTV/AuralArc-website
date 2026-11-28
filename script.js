/*
  AuralArc website configuration.

  Replace these URLs before publishing.
*/

const AURALARC_LINKS = {
  googlePlay: "",

  releases:
    "https://github.com/KeiranGamingTV/AuralArc/releases/latest",

  github:
    "https://github.com/KeiranGamingTV/AuralArc",

  /*
    Optional:
    Direct URL to an MP4/WebM screen recording.

    Example:
    demo: "assets/auralarc-demo.mp4"
  */
  demo: ""
};


/*
  Set download links.
*/

document
  .querySelectorAll('[data-store="releases"]')
  .forEach(link => {
    link.href = AURALARC_LINKS.releases;
  });


/*
  Google Play buttons only appear when a link is provided.
*/

document
  .querySelectorAll('[data-store="google"]')
  .forEach(link => {
    if (AURALARC_LINKS.googlePlay) {
      link.href = AURALARC_LINKS.googlePlay;
    } else {
      link.remove();
    }
  });

if (AURALARC_LINKS.googlePlay) {
  document
    .querySelectorAll(".mobile-app-banner > a")
    .forEach(link => {
      link.href = AURALARC_LINKS.googlePlay;
    });
}


/*
  Set GitHub links.
*/

document
  .querySelectorAll('[data-store="github"]')
  .forEach(link => {
    link.href = AURALARC_LINKS.github;
  });


/*
  Header appearance while scrolling.
*/

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle(
      "scrolled",
      window.scrollY > 10
    );
  },
  {
    passive: true
  }
);


/*
  Mobile navigation.
*/

const menuButton =
  document.querySelector(".menu-toggle");

const mobileMenu =
  document.querySelector(".mobile-menu");

menuButton?.addEventListener(
  "click",
  () => {
    const open =
      mobileMenu.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(open)
    );

    mobileMenu.setAttribute(
      "aria-hidden",
      String(!open)
    );
  }
);


mobileMenu
  ?.querySelectorAll("a")
  .forEach(link => {
    link.addEventListener(
      "click",
      () => {
        mobileMenu.classList.remove("open");

        menuButton?.setAttribute(
          "aria-expanded",
          "false"
        );

        mobileMenu.setAttribute(
          "aria-hidden",
          "true"
        );
      }
    );
  });


/*
  Scroll reveal animations.
*/

const observer =
  new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(
            entry.target
          );
        }
      });
    },
    {
      threshold: 0.12
    }
  );


document
  .querySelectorAll(".reveal")
  .forEach(element => {
    observer.observe(element);
  });


/*
  Current year.
*/

document.getElementById("year").textContent =
  new Date().getFullYear();


/*
  Optional app demo.

  If a demo URL is provided, replace
  the placeholder with a native video.
*/

if (AURALARC_LINKS.demo) {

  const demoContent =
    document.querySelector(".demo-content");

  if (demoContent) {

    demoContent.innerHTML = `
      <video
        controls
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        style="
          width:100%;
          height:100%;
          max-height:560px;
          object-fit:contain;
          background:#000;
        "
      >
        <source
          src="${AURALARC_LINKS.demo}"
          type="video/mp4"
        >

        Your browser does not support
        embedded video.
      </video>
    `;
  }
}


/*
  Mobile app banner.
*/

const mobileBanner =
  document.getElementById(
    "mobileAppBanner"
  );

const closeMobileBanner =
  document.getElementById(
    "closeMobileBanner"
  );


if (
  sessionStorage.getItem(
    "auralarcBannerDismissed"
  ) === "1"
) {
  document.body.classList.add(
    "banner-dismissed"
  );
}


closeMobileBanner?.addEventListener(
  "click",
  () => {

    sessionStorage.setItem(
      "auralarcBannerDismissed",
      "1"
    );

    document.body.classList.add(
      "banner-dismissed"
    );
  }
);

/* Privacy policy window. */

const privacyModal =
    document.getElementById("privacy-modal");

const privacyPolicyLink =
    document.getElementById("privacy-policy-link");

const privacyModalClose =
    document.getElementById("privacy-modal-close");


function openPrivacyModal() {

    if (!privacyModal) {
        return;
    }

    privacyModal.classList.add("is-open");

    privacyModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

    privacyModalClose?.focus();
}


function closePrivacyModal() {

    if (!privacyModal) {
        return;
    }

    privacyModal.classList.remove("is-open");

    privacyModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

    privacyPolicyLink?.focus();
}


/* Open the privacy policy. */

privacyPolicyLink?.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        openPrivacyModal();

    }
);


/* Close using the X button. */

document.addEventListener(
    "click",
    function (event) {

        const target =
            event.target.closest(
                "#privacy-modal-close"
            );

        if (!target) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        closePrivacyModal();

    }
);

/*
 * Close when clicking the modal backdrop.
 *
 * Checking the modal itself rather than relying only on
 * data-close-privacy makes this work regardless of where
 * the attribute is placed inside the modal markup.
 */

privacyModal?.addEventListener(
    "click",
    function (event) {

        if (
            event.target.closest("[data-close-privacy]")
        ) {

            closePrivacyModal();

        }

    }
);


/*
 * Close with Escape.
 *
 * keydown is attached to the document so Escape works
 * even when focus is currently inside the policy content.
 */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            privacyModal?.classList.contains(
                "is-open"
            )
        ) {

            event.preventDefault();

            closePrivacyModal();

        }

    }
);