
const container  = document.querySelector(".container");

export async function display(weather){

    for (const key in weather) {
  const div = document.createElement("div");
  div.textContent = weather[key];
  div.className = key; 
  container.appendChild(div);
}
    

}

