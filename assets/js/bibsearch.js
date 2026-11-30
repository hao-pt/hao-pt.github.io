import { highlightSearchTerm } from "./highlight-search-term.js";

const publicationList = document.getElementById("publication-list");
const views = document.getElementById("publication-views");
const allView = document.getElementById("publications-all");
const input = document.getElementById("bibsearch");
const status = document.getElementById("bibsearch-status");
const groups = publicationList.querySelectorAll("ol.bibliography");
const itemSelector = "#publication-list ol.bibliography > li";
const items = publicationList.querySelectorAll("ol.bibliography > li");
const selectedItems = new Set(Array.from(publicationList.querySelectorAll('.research-paper[data-selected="true"]'), (paper) => paper.closest("li")));

function renderPublications() {
  const term = input?.value.trim().toLowerCase() ?? "";
  groups.forEach((group) => (group.hidden = false));
  items.forEach((item) => (item.hidden = !allView.checked && !selectedItems.has(item)));

  if (CSS.highlights) {
    const nonMatching = highlightSearchTerm({ search: term, selector: `${itemSelector}:not([hidden])` });
    nonMatching?.forEach((item) => (item.hidden = true));
  } else if (term) {
    items.forEach((item) => {
      if (!item.hidden) item.hidden = !item.innerText.toLowerCase().includes(term);
    });
  }

  groups.forEach((group) => {
    group.hidden = !group.querySelector(":scope > li:not([hidden])");
    const heading = group.previousElementSibling;
    if (heading?.matches("h2.bibliography")) heading.hidden = group.hidden;
  });

  if (status) status.hidden = Boolean(publicationList.querySelector("ol.bibliography > li:not([hidden])"));
}

function applyLocation() {
  const hash = window.location.hash.slice(1);
  let fragment = hash;

  try {
    fragment = decodeURIComponent(hash);
  } catch {
    // Keep a literal search term if the hash contains invalid percent escapes.
  }

  const target = document.getElementById(fragment);
  const paper = publicationList.contains(target) ? target.closest("ol.bibliography > li") : null;

  if (paper) {
    if (!selectedItems.has(paper)) allView.checked = true;
    if (input) input.value = "";
  } else if (!target && input) {
    input.value = fragment;
  }

  renderPublications();
  if (paper) target.scrollIntoView();
}

let timeoutId;
input?.addEventListener("input", () => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(renderPublications, 300);
});

views.addEventListener("change", renderPublications);
window.addEventListener("hashchange", applyLocation);
views.hidden = false;
applyLocation();
