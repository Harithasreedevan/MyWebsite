// Replace these values with your public Medium username and profile URL.
const MEDIUM_USERNAME = ""; // Example: "your-medium-username"
const MEDIUM_PROFILE_URL = ""; // Example: "https://medium.com/@your-medium-username"

document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

const profileLink = document.getElementById("medium-profile");
const feed = document.getElementById("medium-feed");
if (profileLink && MEDIUM_PROFILE_URL) profileLink.href = MEDIUM_PROFILE_URL;

if (feed) {
  if (!MEDIUM_USERNAME) {
    feed.innerHTML = '<p class="muted">Add your Medium username in <code>assets/site.js</code> to display recent articles here.</p>';
  } else {
    const rss = encodeURIComponent(`https://medium.com/feed/@${MEDIUM_USERNAME}`);
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rss}`)
      .then(r => r.json())
      .then(data => {
        if (!data.items || !data.items.length) throw new Error("No articles returned");
        feed.innerHTML = data.items.slice(0, 6).map(item => {
          const date = new Date(item.pubDate).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"});
          const description = (item.description || "").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim().slice(0,150);
          return `<article class="card"><p class="eyebrow">${date}</p><h3><a href="${item.link}" target="_blank" rel="noopener">${item.title}</a></h3><p>${description}${description.length===150?"…":""}</p><a href="${item.link}" target="_blank" rel="noopener">Read on Medium →</a></article>`;
        }).join("");
      })
      .catch(() => { feed.innerHTML = '<p class="muted">Articles could not be loaded automatically. Please visit the Medium profile using the link below.</p>'; });
  }
}
