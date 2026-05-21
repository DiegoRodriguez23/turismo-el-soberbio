document.getElementById("explorarBtn").addEventListener("click", function() {
  document.getElementById("atractivos").scrollIntoView({
    behavior: "smooth"
  });
});

const elementos = document.querySelectorAll(".hidden");

const mostrarElementos = () => {
  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const alturaPantalla = window.innerHeight;

    if (top < alturaPantalla - 100) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", mostrarElementos);

const secciones = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let actual = "";

  secciones.forEach(sec => {
    const top = sec.offsetTop;
    if (pageYOffset >= top - 100) {
      actual = sec.getAttribute("id");
    }
  });

  links.forEach(link => {
    link.classList.remove("activo");
    if (link.getAttribute("href") === "#" + actual) {
      link.classList.add("activo");
    }
  });
});