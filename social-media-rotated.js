document.addEventListener("DOMContentLoaded", () => {
  try {
    const params = new URLSearchParams(location.search);
    const client = new StreamerbotClient({
      host: params.get("host") || "127.0.0.1",
      port: parseInt(params.get("port") || 8080, 10),
      endpoint: params.get("endpoint") || "/",
      password: params.get("password") || "",
      autoReconnect: true,
      immediate: true,
      onConnect: () => {
        console.log("✅ Streamer.bot verbunden!");
      },
      onDisconnect: () => {
        console.warn("⚠️ Streamer.bot getrennt - versuche Reconnect...");
      },
      onError: () => {
        console.error("❌ Streamer.bot Verbindungsfehler!");
      },
    });

    let isAnimationRunning = false;

    const GLOBAL_VAR_DATA = "socialMediaDataGlobalVar";

    client.on("Misc.GlobalVariableUpdated", ({ data }) => {
      if (!data || !data.name) {
        console.warn("⚠️ Event ohne data.name empfangen:", data);
        return;
      }

      const nameVar = data.name || "";
      const value = data.newValue || "";

      if (nameVar === GLOBAL_VAR_DATA) {
        try {
          const dataPackage = JSON.parse(value);
          console.log(`📥 Datenpaket empfangen:`);
          console.log(`   Items: ${dataPackage.Items.length}`);
          console.log(`   Loading: ${dataPackage.Loading}ms`);
          console.log(`   OnOff: ${dataPackage.OnOff}ms`);
          console.log(`   Total: ${dataPackage.TotalDuration}ms`);

          if (dataPackage.Items.length > 0 && !isAnimationRunning) {
            console.log("🚀 Starte Animation Sequenz...");
            socialMediaRotatedSequence(dataPackage);
          }
        } catch (e) {
          console.error("❌ JSON Parse Fehler:", e);
        }
      }
    });

    const html = document.documentElement;
    const head = document.head;
    const body = document.body;

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const none = "none";
    const def = "default";
    const hidden = "hidden";
    const visible = "visible";
    const zero = 0;
    const one = 1;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    function styleData(currentSocialMediaName) {
      return `
.social-media-rotated-images[alt="${currentSocialMediaName}"] {
  background: rgba(0, 0, 0, 0) !important;
  display: flex !important;
  align-items: center !important;
  align-content: center !important;
  justify-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  font-size: 20px !important;
  color: rgba(0, 0, 0, 0) !important;
  text-decoration: none !important;
}
      `;
    }

    function updateStyle(currentSocialMediaName) {
      const style = document.querySelector("style");
      if (!style) {
        console.warn(
          "Es ist kein Style-Tag im Head bereich vom HTML Dokument gefunden!",
        );
        return;
      }

      if (head && style) {
        style.innerHTML = styleData(currentSocialMediaName);
      }
    }

    function adjustContainerPositionAndSize(text) {
      const nameElement = socialMediaRotatedName;
      const nameContainer = socialMediaRotatedNameDiv;
      const backgroundContainer = backgroundImagesNameDiv;

      if (!nameElement || !nameContainer || !backgroundContainer) {
        console.warn("⚠️ Container-Elemente nicht gefunden!");
        return;
      }

      const MIN_WIDTH = 600;
      const MAX_WIDTH = 1400;
      const PADDING = 120;
      const FONT_SIZE = 45;

      const TOP_PERCENT = 25;
      const BASE_LEFT_PERCENT = 49;
      const HEIGHT_PX = 120;

      const BASE_MARGIN = {
        top: 5,
        right: 5,
        bottom: 5,
        left: 5,
      };

      const tempElement = document.createElement("span");
      tempElement.style.position = "absolute";
      tempElement.style.visibility = "hidden";
      tempElement.style.whiteSpace = "nowrap";
      tempElement.style.fontSize = `${FONT_SIZE}px`;
      tempElement.style.fontFamily = '"Roboto-Bold", Helvetica, sans-serif';
      tempElement.style.fontWeight = "bold";
      tempElement.innerText = text;

      body.appendChild(tempElement);
      const textWidth = tempElement.offsetWidth;
      body.removeChild(tempElement);

      let containerWidthPx = Math.ceil(textWidth + PADDING);
      containerWidthPx = Math.max(
        MIN_WIDTH,
        Math.min(containerWidthPx, MAX_WIDTH),
      );

      const nameContainerWidthPx = containerWidthPx;
      const backgroundContainerWidthPx = containerWidthPx - 20;
      const nameElementWidthPx = containerWidthPx - 40;

      const widthScale = containerWidthPx / 940;
      const marginTop = Math.round(BASE_MARGIN.top * widthScale);
      const marginRight = Math.round(BASE_MARGIN.right * widthScale);
      const marginBottom = Math.round(BASE_MARGIN.bottom * widthScale);
      const marginLeft = Math.round(BASE_MARGIN.left * widthScale);

      const widthDifference = containerWidthPx - 940;
      const leftAdjustment = (widthDifference / 1920) * 50;
      const leftPercent = BASE_LEFT_PERCENT + leftAdjustment;
      const finalLeftPercent = Math.min(Math.max(leftPercent, 35), 65);

      nameElement.innerText = text;

      nameContainer.style.width = `${nameContainerWidthPx}px`;
      nameContainer.style.height = `${HEIGHT_PX}px`;
      nameContainer.style.left = `${finalLeftPercent}%`;
      nameContainer.style.top = `${TOP_PERCENT}%`;
      nameContainer.style.margin = `${marginTop}px ${marginRight}px ${marginBottom}px ${marginLeft}px`;
      nameContainer.style.transform = "translate(-50%, -50%)";
      nameContainer.style.transition =
        "width 0.4s ease, height 0.4s ease, left 0.4s ease, top 0.4s ease, margin 0.4s ease";

      const bgMarginScale = backgroundContainerWidthPx / 920;
      const bgMargin = {
        top: Math.round(6.25 * bgMarginScale),
        right: Math.round(6.25 * bgMarginScale),
        bottom: Math.round(6.25 * bgMarginScale),
        left: Math.round(6.25 * bgMarginScale),
      };

      backgroundContainer.style.width = `${backgroundContainerWidthPx}px`;
      backgroundContainer.style.height = `${HEIGHT_PX - 20}px`;
      backgroundContainer.style.margin = `${bgMargin.top}px ${bgMargin.right}px ${bgMargin.bottom}px ${bgMargin.left}px`;
      backgroundContainer.style.transition =
        "width 0.4s ease, height 0.4s ease, margin 0.4s ease";

      nameElement.style.width = `${nameElementWidthPx}px`;
      nameElement.style.height = `${HEIGHT_PX - 40}px`;
      nameElement.style.fontSize = `${FONT_SIZE}px`;
      nameElement.style.margin = `${BASE_MARGIN.top}px ${BASE_MARGIN.right}px ${BASE_MARGIN.bottom}px ${BASE_MARGIN.left}px`;
      nameElement.style.transition =
        "width 0.4s ease, height 0.4s ease, font-size 0.4s ease, margin 0.4s ease";
    }

    (function bodyToken() {
      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((event) => {
        if (!event) return;
        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          webkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    })();

    const get = (id) =>
      document.getElementById(id) || document.querySelector("#" + id);

    const socialMediaRotatedMainDiv = get("socialMediaRotatedMainContainerId");
    const socialMediaRotatedSubDiv = get("socialMediaRotatedSubContainerId");
    const socialMediaRotatedImagesDiv = get(
      "socialMediaRotatedImagesContainerId",
    );
    const backgroundImagesDiv = get("backgroundImagesContainerId");
    const socialMediaRotatedImages = get("socialMediaRotatedImagesId");
    const socialMediaRotatedNameDiv = get("socialMediaRotatedNameContainerId");
    const backgroundImagesNameDiv = get("backgroundImagesNameContainerId");
    const socialMediaRotatedName = get("socialMediaRotatedNameId");

    function hiddenElement() {
      const elementArray = [
        backgroundImagesDiv,
        backgroundImagesNameDiv,
        socialMediaRotatedName,
      ].filter(Boolean);

      elementArray.forEach((element) => {
        if (!element) return;
        element.style.visibility = hidden;
        element.style.opacity = zero;
      });

      socialMediaRotatedImages.src = "";
      socialMediaRotatedImages.alt = "";
      socialMediaRotatedName.innerText = "";
    }
    hiddenElement();

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    async function socialMediaRotatedSequence(dataPackage) {
      if (isAnimationRunning) {
        console.warn("⚠️ Animation läuft bereits!");
        return;
      }

      if (
        !dataPackage ||
        !dataPackage.Items ||
        dataPackage.Items.length === 0
      ) {
        console.warn("⚠️ Keine Social Media Daten vorhanden!");
        return;
      }

      isAnimationRunning = true;

      const socialMediaArray = dataPackage.Items;
      const loading = dataPackage.Loading;
      const onOff = dataPackage.OnOff;

      const cssClassImagesSlideRotatedIn = "images-slide-rotated-in";
      const cssClassImagesSlideRotatedOut = "images-slide-rotated-out";
      const cssClassTextWithContainerSlideIn = "text-with-container-slide-in";
      const cssClassTextWithContainerSlideOut = "text-with-container-slide-out";
      const cssClassFadeIn = "fade-in";
      const cssClassFadeOut = "fade-out";
      const cssClassUnderlineSlideIn = "underline-slide-in";
      const cssClassUnderlineSlideOut = "underline-slide-out";

      const transitionProperty =
        "visibility 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95), opacity 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95)";

      const firstMedia = socialMediaArray[0];
      console.log(`1️⃣ Zeige erstes Icon: ${firstMedia.Name}`);

      socialMediaRotatedImages.src = firstMedia.ImgUrl;
      socialMediaRotatedImages.alt = firstMedia.Name;
      adjustContainerPositionAndSize(firstMedia.Name);
      updateStyle(firstMedia.Name);

      await wait(loading);

      backgroundImagesDiv.style.visibility = visible;
      backgroundImagesDiv.style.opacity = one;
      backgroundImagesDiv.style.transition = transitionProperty;
      backgroundImagesDiv.classList.add(cssClassImagesSlideRotatedIn);
      await wait(onOff);

      backgroundImagesNameDiv.style.visibility = visible;
      backgroundImagesNameDiv.style.opacity = one;
      backgroundImagesNameDiv.style.transition = transitionProperty;
      backgroundImagesNameDiv.classList.add(cssClassTextWithContainerSlideIn);
      await wait(onOff);

      socialMediaRotatedName.style.visibility = visible;
      socialMediaRotatedName.style.opacity = one;
      socialMediaRotatedName.style.transition = transitionProperty;
      socialMediaRotatedName.classList.add(cssClassUnderlineSlideIn);
      await wait(onOff);

      await wait(firstMedia.Duration);

      for (let i = 1; i < socialMediaArray.length - 1; i++) {
        const media = socialMediaArray[i];
        console.log(`${i + 1}️⃣ Wechsel zu: ${media.Name}`);

        backgroundImagesDiv.classList.remove(
          cssClassImagesSlideRotatedIn,
          cssClassFadeIn,
        );
        backgroundImagesNameDiv.classList.remove(
          cssClassTextWithContainerSlideIn,
          cssClassFadeIn,
        );
        socialMediaRotatedName.classList.remove(cssClassUnderlineSlideIn);

        backgroundImagesDiv.classList.add(cssClassFadeOut);
        backgroundImagesNameDiv.classList.add(cssClassFadeOut);
        socialMediaRotatedName.classList.add(cssClassUnderlineSlideOut);
        await wait(onOff);

        backgroundImagesDiv.style.visibility = hidden;
        backgroundImagesDiv.style.opacity = zero;
        backgroundImagesDiv.style.transition = transitionProperty;

        backgroundImagesNameDiv.style.visibility = hidden;
        backgroundImagesNameDiv.style.opacity = zero;
        backgroundImagesNameDiv.style.transition = transitionProperty;

        socialMediaRotatedName.style.visibility = hidden;
        socialMediaRotatedName.style.opacity = zero;
        socialMediaRotatedName.style.transition = transitionProperty;
        await wait(loading);

        socialMediaRotatedImages.src = media.ImgUrl;
        socialMediaRotatedImages.alt = media.Name;
        adjustContainerPositionAndSize(media.Name);
        updateStyle(media.Name);

        backgroundImagesDiv.style.visibility = visible;
        backgroundImagesDiv.style.opacity = one;
        backgroundImagesDiv.style.transition = transitionProperty;

        backgroundImagesNameDiv.style.visibility = visible;
        backgroundImagesNameDiv.style.opacity = one;
        backgroundImagesNameDiv.style.transition = transitionProperty;

        socialMediaRotatedName.style.visibility = visible;
        socialMediaRotatedName.style.opacity = one;
        socialMediaRotatedName.style.transition = transitionProperty;
        await wait(onOff);

        backgroundImagesDiv.classList.remove(cssClassFadeOut);
        backgroundImagesDiv.classList.add(cssClassFadeIn);

        backgroundImagesNameDiv.classList.remove(cssClassFadeOut);
        backgroundImagesNameDiv.classList.add(cssClassFadeIn);

        socialMediaRotatedName.classList.remove(cssClassUnderlineSlideOut);
        socialMediaRotatedName.classList.add(cssClassUnderlineSlideIn);
        await wait(onOff);

        await wait(media.Duration);
      }

      if (socialMediaArray.length > 1) {
        const lastMedia = socialMediaArray[socialMediaArray.length - 1];
        console.log(
          `${socialMediaArray.length}️⃣ Letztes Icon: ${lastMedia.Name}`,
        );

        backgroundImagesDiv.classList.remove(cssClassFadeIn);
        backgroundImagesNameDiv.classList.remove(cssClassFadeIn);
        socialMediaRotatedName.classList.remove(cssClassUnderlineSlideIn);

        backgroundImagesDiv.classList.add(cssClassFadeOut);
        backgroundImagesNameDiv.classList.add(cssClassFadeOut);
        socialMediaRotatedName.classList.add(cssClassUnderlineSlideOut);
        await wait(onOff);

        backgroundImagesDiv.style.visibility = hidden;
        backgroundImagesDiv.style.opacity = zero;
        backgroundImagesDiv.style.transition = transitionProperty;

        backgroundImagesNameDiv.style.visibility = hidden;
        backgroundImagesNameDiv.style.opacity = zero;
        backgroundImagesNameDiv.style.transition = transitionProperty;

        socialMediaRotatedName.style.visibility = hidden;
        socialMediaRotatedName.style.opacity = zero;
        socialMediaRotatedName.style.transition = transitionProperty;
        await wait(loading);

        socialMediaRotatedImages.src = lastMedia.ImgUrl;
        socialMediaRotatedImages.alt = lastMedia.Name;
        adjustContainerPositionAndSize(lastMedia.Name);
        updateStyle(lastMedia.Name);

        backgroundImagesDiv.style.visibility = visible;
        backgroundImagesDiv.style.opacity = one;
        backgroundImagesDiv.style.transition = transitionProperty;

        backgroundImagesNameDiv.style.visibility = visible;
        backgroundImagesNameDiv.style.opacity = one;
        backgroundImagesNameDiv.style.transition = transitionProperty;

        socialMediaRotatedName.style.visibility = visible;
        socialMediaRotatedName.style.opacity = one;
        socialMediaRotatedName.style.transition = transitionProperty;
        await wait(onOff);

        backgroundImagesDiv.classList.remove(cssClassFadeOut);
        backgroundImagesDiv.classList.add(cssClassFadeIn);

        backgroundImagesNameDiv.classList.remove(cssClassFadeOut);
        backgroundImagesNameDiv.classList.add(cssClassFadeIn);

        socialMediaRotatedName.classList.remove(cssClassUnderlineSlideOut);
        socialMediaRotatedName.classList.add(cssClassUnderlineSlideIn);
        await wait(onOff);

        await wait(lastMedia.Duration);
      }

      socialMediaRotatedName.classList.remove(cssClassUnderlineSlideIn);
      socialMediaRotatedName.classList.add(cssClassUnderlineSlideOut);
      socialMediaRotatedName.style.visibility = hidden;
      socialMediaRotatedName.style.opacity = zero;
      await wait(onOff);

      backgroundImagesNameDiv.classList.remove(cssClassFadeIn);
      backgroundImagesNameDiv.classList.add(cssClassTextWithContainerSlideOut);
      backgroundImagesNameDiv.style.visibility = hidden;
      backgroundImagesNameDiv.style.opacity = zero;

      backgroundImagesDiv.classList.remove(cssClassFadeIn);
      backgroundImagesDiv.classList.add(cssClassImagesSlideRotatedOut);
      backgroundImagesDiv.style.visibility = hidden;
      backgroundImagesDiv.style.opacity = zero;
      await wait(onOff);

      backgroundImagesDiv.classList.remove(cssClassImagesSlideRotatedOut);
      backgroundImagesNameDiv.classList.remove(
        cssClassTextWithContainerSlideOut,
      );
      socialMediaRotatedName.classList.remove(cssClassUnderlineSlideOut);

      await wait(loading);

      isAnimationRunning = false;
      hiddenElement();
      console.log("✅ Animation Sequenz beendet!");
    }

    (function elementToken() {
      const elementArray = [
        socialMediaRotatedMainDiv,
        socialMediaRotatedSubDiv,
        socialMediaRotatedImagesDiv,
        backgroundImagesDiv,
        socialMediaRotatedImages,
        socialMediaRotatedNameDiv,
        backgroundImagesNameDiv,
        socialMediaRotatedName,
      ];
      const eventArray = [copy, dragstart, keydown, select];

      elementArray.forEach((element) => {
        if (!element) return;

        eventArray.forEach((event) => {
          if (!event) return;
          element.addEventListener(event, (e) => e.preventDefault());
        });
      });

      elementArray.filter(Boolean).forEach((element) => {
        if (!element) return;

        if (robotoBold) {
          Object.assign(element.style, {
            fontFamily: robotoBold,
            webkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        }
      });
    })();
  } catch (error) {
    console.error("❌ Haupt-Fehler:", error);
  }
});
