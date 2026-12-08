/* FOXPIPO — page markup: calculator / home page
   file: views/calc.view.js */
mountView(`
      <!-- CALCULATOR / HOME -->
      <section id="view-calc" class="view">
        <section
          class="hero-slider"
          id="heroSlider"
          role="region"
          aria-roledescription="carousel"
          aria-label="بنرهای فاکس‌پیپو"
        >
          <div class="hero-frame" id="heroFrame">
            <img
              class="hero-image"
              id="heroImage"
              src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="
              alt=""
              aria-hidden="true"
              width="1440"
              height="810"
              fetchpriority="high"
            />
            <div class="hero-scrim"></div>
            <div
              class="hero-content"
              id="heroContent"
              aria-live="polite"
              aria-atomic="true"
            >
              <span class="hero-kicker" id="heroKicker"></span>
              <h2 id="heroTitle"></h2>
              <p id="heroText"></p>
              <button class="btn gold" id="heroCta" type="button"></button>
            </div>
            <button
              class="hero-arrow"
              id="heroPrev"
              type="button"
              aria-label="بنر قبلی"
            >
              ‹
            </button>
            <div class="hero-dots" id="heroDots" aria-label="انتخاب بنر"></div>
            <button
              class="hero-arrow"
              id="heroNext"
              type="button"
              aria-label="بنر بعدی"
            >
              ›
            </button>
            <span class="hero-hint" id="heroHint"></span>
          </div>
        </section>
        <div class="mq-stage" id="mqStage"><nav class="mq" id="mq"><div class="mq-track" id="mqTrack"></div></nav><div class="fox-layer" id="foxLayer"></div></div>
      </section>
`);

FP.mod('views/calc.view.js');
