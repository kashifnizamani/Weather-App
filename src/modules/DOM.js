const container = document.querySelector(".container");
const body = document.querySelector("body");

const icons = require.context("../icons", false, /\.png$/);

function getIcon(key) {
  try {
    return icons(`./${key}.png`);
  } catch (err) {
    return null;
  }
}

export function display(weather) {
  container.innerHTML = "";
  for (const key in weather) {
    const span = document.createElement("span");
    const div = document.createElement("div");
    div.textContent = key + ": " + weather[key];
    span.className = key;

    let iconSrc;
    if (key === "Conditions") {
      if (weather[key] == "Overcast") {
        iconSrc = icons(`./overcast.png`);
        body.style.cssText =
          "background: linear-gradient(to top, #bdc3c7, #2c3e50)";
      } else if (weather[key] == "Partially cloudy") {
        iconSrc = icons(`./Partially_Cloudy.png`);
        body.style.cssText =
          " background: linear-gradient(to top, #d7d2cc, #304352)";
      } else {
        iconSrc = icons(`./sunny.png`);
        body.style.cssText =
          "background: linear-gradient(to top, #fceabb, #f8b500)";
      }
    } else {
      iconSrc = getIcon(key);
    }

    if (iconSrc) {
      const img = document.createElement("img");
      img.src = iconSrc;
      img.alt = key;
      span.appendChild(img);
    }

    span.appendChild(div);
    container.appendChild(span);
  }
}
