
["dragover", "drop"].forEach(evtName => {
  document.addEventListener(evtName, (e) => e.preventDefault());
});

function isImage(file){
  return file && file.type && file.type.startsWith("image/");
}

function setPreview(dropzone, file){
  if(!isImage(file)){
    alert("Por favor, seleccioná/soltá un archivo de imagen (jpg, png, webp, etc.)");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    dropzone.style.backgroundImage = `url("${reader.result}")`;
    dropzone.classList.add("has-image");
    const label = dropzone.querySelector("label");
    if(label){ label.textContent = file.name; }
  };
  reader.readAsDataURL(file);
}

function wireDropzone(dropzone){
  const inputId = dropzone.getAttribute("data-for");
  const input = document.getElementById(inputId);
  if(!input) return;

  input.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if(file) setPreview(dropzone, file);
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.remove("dragover");
    const files = e.dataTransfer.files;
    if(files && files.length > 0) setPreview(dropzone, files[0]);
  });

  dropzone.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " "){
      e.preventDefault();
      const label = dropzone.querySelector("label");
      if(label){ label.click(); } else { input.click(); }
    }
  });
}

document.querySelectorAll(".dropzone").forEach(wireDropzone);
