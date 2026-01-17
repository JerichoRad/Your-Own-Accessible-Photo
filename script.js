function showAlt(img) {
  document.getElementById("display").innerText = img.alt;
}

function resetAlt() {
  document.getElementById("display").innerText = "Hover or focus on an image.";
}

function addTabIndex() {
  console.log("Adding tabindex to images");
  let images = document.querySelectorAll("img");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
