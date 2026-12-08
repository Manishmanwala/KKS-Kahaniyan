export function renderPageOne(container) {
  if (!container) return;

  container.innerHTML = `
    <article class="kks-story-sheet">
      <span class="kks-story-badge">नई कहानी</span>
      <h1 class="kks-story-heading">यहाँ कहानी का शीर्षक</h1>
      <div class="kks-story-meta">KKS कहानियाँ</div>

      <div class="kks-story-reader">
        <p>यहाँ कहानी का असली कंटेंट आएगा।</p>
      </div>
    </article>
  `;
}

export function init(context = {}) {
  if (!document.querySelector('link[href="./06-page-one/layout.css"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "./06-page-one/layout.css";
    document.head.appendChild(css);
  }

  const feed =
    document.getElementById("kks-home-feed") ||
    context.root ||
    document.getElementById("app-root");

  renderPageOne(feed);
}