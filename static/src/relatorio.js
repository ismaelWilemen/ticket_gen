function toggleField(fieldId, value) {
  const field = document.getElementById(fieldId);
  if (value === "sim") {
    field.classList.add("visivel");
  } else {
    field.classList.remove("visivel");
  }
}
document.addEventListener("DOMContentLoaded", function () {
  function copiarTexto(texto) {
    const el = document.createElement("textarea");
    el.value = texto;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
  }

  document.querySelector(".relatorio-copy").addEventListener("click", () => {
    const texto = document.querySelector(".relatorio-gerado p").innerText;
    copiarTexto(texto);
    document.querySelector(".relatorio-copy").classList.add("copiado");

    setTimeout(() => {
      document.querySelector(".relatorio-copy").classList.remove("copiado");
    }, 2000);
  });
});
