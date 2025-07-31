

const container  = document.querySelector(".container");


const icons = require.context('../icons', false, /\.png$/);

function getIcon(key) {
  try {

    return icons(`./${key}.png`);
  } catch (err) {
    return null;
  }
}

export async function display(weather){

    for (const key in weather) {
  const span = document.createElement("span");
  const div = document.createElement("div");
  let iconSrc;
   if(key === "Conditions"){
    if(weather[key] == "overcast")
        iconSrc = icons(`./overcast.png`);
    else if(weather[key] == "Partially cloudy")
        iconSrc = icons(`./Partially_Cloudy.png`);
    else
        iconSrc = icons(`./sunny.png`);
   }
   else{
    iconSrc = getIcon(key);

   }

   
    if (iconSrc) {
      const img = document.createElement("img");
      img.src = iconSrc;
      img.alt = key;
      span.appendChild(img);
    }

  div.textContent = key + ": " + weather[key];
  span.className = key; 
  span.appendChild(div);
  container.appendChild(span);
}
    

}

