const fonts = [
  "Arial",
  "Verdana",
  "Georgia",
  "Trebuchet MS",
  "Tahoma",
  "Segoe UI",
  "Roboto",
  "Open Sans",
  "Lato",
  "Comic Sans MS",
  "Brush Script MT",
  "Lucida Handwriting",
  "Segoe Script",
  "Snell Roundhand",
  "Apple Chancery",
  "Cursive"
];

chrome.storage.sync.get(["enabled"], (data) => {
  if (data.enabled === false) return;

  const font = fonts[Math.floor(Math.random() * fonts.length)];

  const style = document.createElement("style");
  style.innerHTML = `
    * {
      font-family: ${font} !important;
    }
  `;
  document.head.appendChild(style);
});
