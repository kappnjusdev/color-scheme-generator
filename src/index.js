const baseURL = "https://www.thecolorapi.com/scheme";
const form = document.querySelector("form");
const colorSchemeEl = document.getElementById("color-scheme-container");

let colorScheme = [];

function renderColorScheme(colorArr) {
  let html = "";
  for (let color of colorArr) {
    html += `
      <div class="color-column">
        <div style="background: ${color}"></div>
        <p>${color}</p>
      </div>
    `;
  }
  document.getElementById("color-scheme-container").innerHTML = html;
}

function renderError() {
  colorSchemeEl.innerHTML = `<p style="color:#f87171;padding:16px">Failed to load color scheme. Please try again.</p>`;
}

colorSchemeEl.addEventListener("click", (e) => {
  const column = e.target.closest(".color-column");
  if (!column) return;
  const color = column.querySelector("p").textContent;
  navigator.clipboard.writeText(color);
});

fetch(baseURL + "?hex=000000&mode=monochrome")
  .then((res) => res.json())
  .then((data) => {
    colorScheme = [];
    for (let color of data.colors) {
      colorScheme.push(color.hex.value);
    }
    renderColorScheme(colorScheme);
  })
  .catch(renderError);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const seedColor = document.getElementById("seed-color").value.slice(1);
  const colorSchemeMode = document.getElementById("color-scheme-mode").value;
  const queryString = "?hex=" + seedColor + "&mode=" + colorSchemeMode;

  fetch(baseURL + queryString)
    .then((res) => res.json())
    .then((data) => {
      colorScheme = [];
      for (let color of data.colors) {
        colorScheme.push(color.hex.value);
      }
      renderColorScheme(colorScheme);
    })
    .catch(renderError);
});
