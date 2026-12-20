import data from "../projects.json" with { type: "json" };
var today = new Date();
setup();

function setup() {
  // Hero project
  document.getElementById("heroProject").appendChild(createProjectCard(data[0]));

  // Other project cards
  const container = document.getElementById("project-container");
  const fragment = document.createDocumentFragment();
  data.map(createProjectCard).forEach((card) => fragment.appendChild(card));
  container.appendChild(fragment);

  // Set up daily seeded accent colour
  const accent = getAccentColour();
  console.log(accent);
  document.documentElement.style.cssText = `--accent: ${accent}`;

  // Set up scroll-up button (it should only appear once you scroll past the header)
  window.addEventListener("scroll", () => {
    const button = document.getElementById("scrollUpButton");
    const show = window.scrollY >= window.innerHeight - 1;

    button.style.opacity = show ? "1" : "0";
    button.style.pointerEvents = show ? "auto" : "none";
    button.setAttribute("aria-hidden", !show);
  });
}

/**
 * Creating project card.
 */

function createProjectCard(project) {
  const { key, name, description, tags, url } = project;

  return createElement(
    "a",
    { href: url, target: "_blank", classList: "project-card" },
    createElement("img", { src: `public/projectImages/${[project.key]}.png`, alt: `${project.name} project image` }),
    createElement(
      "div",
      { classList: "card-content" },
      createElement("h3", {}, project.name),
      createElement("p", {}, project.description),
      createElement(
        "div",
        { classList: "tags" },
        ...project.tags.map((tag) => createElement("span", {}, tag)),
      ),
    ),
  );
}

function createElement(tag, attributes, ...content) {
  const el = document.createElement(tag);
  for (let [key, value] of Object.entries(attributes)) {
    console.log(key, value);
    el[key] = value;
  }
  for (const child of content || []) {
    if (typeof child == "string") el.append(child);
    else el.appendChild(child);
  }
  return el;
}

/**
 * Generate accent colour.
 * We select one of 330 colours which are seeded related to the day. Thus, the same colour won't appear for another 330 days.
 */

function getAccentColour() {
  const seed = generateSeed();
  const colourRGB = getColourFromSeed(seed);
  return `rgb(${colourRGB.join(", ")})`;
}

// Generates a seed based on the day for 1 of 330 potential colours
function generateSeed() {
  const day = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000,
  );

  const jump = 137; // Makes the pattern skip lots of colours to seem less pattern-like
  const index = (day * 137) % 330;

  return index;
}

function getColourFromSeed(seed) {
  let permutationIndex = Math.floor(seed / 54);
  const remainder = seed % 54;

  let xxx = 199 + remainder;
  // Special case where there are either two 198s or two 253s
  if (permutationIndex == 6) {
    xxx = seed % 2 == 0 ? 198 : 253;
    permutationIndex = 329 - seed;
  }

  const permutations = [
    [xxx, 198, 253],
    [xxx, 253, 198],
    [198, 253, xxx],
    [253, 198, xxx],
    [253, xxx, 198],
    [198, xxx, 253],
  ];
  return permutations[permutationIndex];
}
