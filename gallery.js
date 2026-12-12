function upDate(previewPic) {
  // Vérifie que l'événement se déclenche
  console.log("upDate appelée");
  console.log(previewPic.alt);
  console.log(previewPic.src);

  const image = document.getElementById("image");

  // Affiche le texte alternatif et l'image de la vignette
  image.textContent = previewPic.alt;
  image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const image = document.getElementById("image");

  // Rétablit les valeurs d'origine
  image.style.backgroundImage = "url('')";
  image.textContent = "Hover over an image below to display here";
}
