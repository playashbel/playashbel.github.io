"use strict";

const fields = new URLSearchParams(location.search);
const channels = new Set(["instagram", "discord", "reddit", "youtube", "x", "bluesky", "steam", "press", "direct", "other"]);
const entryChannels = {"/ig/": "instagram", "/x/": "x", "/yt/": "youtube", "/links/": "instagram"};
const rawSource = fields.get("utm_source")?.trim().toLowerCase();
const channel = entryChannels[location.pathname] || (rawSource ? (channels.has(rawSource) ? rawSource : "other") : "direct");
if (channel !== "direct") {
  for (const link of document.querySelectorAll("a[data-carry]")) {
    const destination = new URL(link.href);
    if (destination.origin === location.origin && !link.getAttribute("href").startsWith("#") && !destination.searchParams.has("utm_source")) {
      destination.searchParams.set("utm_source", channel);
      link.href = destination.href;
    }
  }
}

const form = document.querySelector("form[data-action]");
if (form) {
  if (form.dataset.action === "register") {
    if (form.elements.source.value === "direct") form.elements.source.value = channel;
  } else {
    const key = fields.get("key") || "";
    if (/^[a-f0-9]{64}$/.test(key)) {
      form.elements.key.value = key;
    } else {
      form.hidden = true;
      document.querySelector("[role='status']").textContent = "Open the unsubscribe link at the bottom of your ASHBEL email.";
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (button.disabled) return;
    button.disabled = true;
    const status = document.querySelector("[role='status']");
    status.textContent = form.dataset.action === "register" ? "Adding your email…" : "Removing your email…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(new FormData(form)),
        signal: AbortSignal.timeout(20000)
      });
      if (response.status === 422) {
        status.textContent = "Enter your email and tick the box to join the list.";
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Unconfirmed");
      form.reset();
      location.assign(form.dataset.confirm);
    } catch {
      status.textContent = "We couldn’t confirm your request. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
}
