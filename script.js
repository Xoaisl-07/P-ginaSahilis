
const inicio = document.getElementById("inicio");
const codigo = document.getElementById("codigo");
const final = document.getElementById("final");

const abrir = document.getElementById("abrir");
const comprobar = document.getElementById("comprobar");
const volver = document.getElementById("volver");

const clave = document.getElementById("clave");
const error = document.getElementById("error");

const canvas = document.getElementById("dibujo");
const ctx = canvas.getContext("2d");


// CAMBIAR PANTALLAS

function cambiarPantalla(pantalla) {

  document.querySelectorAll(".pantalla").forEach(p => {
    p.classList.remove("activa");
  });

  pantalla.classList.add("activa");
}


// ABRIR REGALO

abrir.addEventListener("click", () => {

  cambiarPantalla(codigo);

  clave.value = "";
  error.textContent = "";

  clave.focus();

});


// VOLVER

volver.addEventListener("click", () => {

  clave.value = "";
  error.textContent = "";

  cambiarPantalla(inicio);

});


// COMPROBAR CONTRASEÑA

function desbloquear() {

  if (clave.value === "1114") {

    error.textContent = "";

    cambiarPantalla(final);

    clave.blur();

    setTimeout(() => {
      iniciarDibujo();
    }, 300);

  } else {

    error.textContent =
      "Ese no es el código... inténtalo otra vez 💗";

    clave.value = "";
    clave.focus();

  }

}

comprobar.addEventListener("click", desbloquear);

clave.addEventListener("keydown", (e) => {

  if (e.key === "Enter") {
    desbloquear();
  }

});


// PIXEL ART

function pixel(x, y, color, w = 1, h = 1) {

  ctx.fillStyle = color;

  ctx.fillRect(x, y, w, h);

}


// GATITO

function dibujarGatito() {

  // Orejas

  pixel(27, 13, "#77717f", 9, 10);
  pixel(48, 13, "#77717f", 9, 10);

  pixel(30, 15, "#f3a6b9", 4, 5);
  pixel(51, 15, "#f3a6b9", 4, 5);


  // Cabeza

  pixel(25, 19, "#aaa3b0", 34, 25);
  pixel(29, 17, "#aaa3b0", 26, 28);


  // Mejillas

  pixel(29, 32, "#f6a6b7", 6, 3);
  pixel(49, 32, "#f6a6b7", 6, 3);


  // Ojos

  pixel(34, 27, "#49404b", 3, 4);
  pixel(48, 27, "#49404b", 3, 4);


  // Nariz y boca

  pixel(41, 32, "#e67c9e", 3, 2);
  pixel(42, 34, "#63505e", 1, 2);

  pixel(39, 35, "#63505e", 2, 1);
  pixel(44, 35, "#63505e", 2, 1);


  // Cuerpo

  pixel(29, 44, "#aaa3b0", 27, 17);
  pixel(34, 43, "#aaa3b0", 18, 5);

  pixel(35, 48, "#f8e9ec", 15, 12);


  // Patitas

  pixel(30, 58, "#88818e", 9, 5);
  pixel(47, 58, "#88818e", 9, 5);


  // Cola

  pixel(55, 50, "#aaa3b0", 5, 5);
  pixel(59, 46, "#aaa3b0", 4, 6);
  pixel(57, 43, "#aaa3b0", 5, 4);


  // Brazos

  pixel(24, 46, "#aaa3b0", 7, 13);
  pixel(53, 43, "#aaa3b0", 8, 8);

}


// FLORES

function dibujarFlores(progreso) {

  const flores = [

    { x: 68, y: 16, color: "#ff8bb5" },

    { x: 78, y: 11, color: "#f7b3d0" },

    { x: 87, y: 19, color: "#e97ca9" }

  ];


  flores.forEach((f, i) => {

    const avance = Math.max(
      0,
      Math.min(1, progreso * 1.5 - i * 0.12)
    );


    if (avance > 0) {

      const altura = Math.floor(21 * avance);


      // Tallos

      pixel(
        f.x,
        f.y + 7,
        "#57986a",
        2,
        altura
      );


      // Hojas

      if (avance > 0.45) {

        pixel(f.x - 3, f.y + 17, "#68b47b", 4, 3);

        pixel(f.x + 1, f.y + 22, "#68b47b", 4, 3);

      }


      // Pétalos

      if (avance > 0.8) {

        pixel(f.x - 3, f.y + 2, f.color, 4, 4);

        pixel(f.x + 2, f.y + 2, f.color, 4, 4);

        pixel(f.x, f.y - 2, f.color, 4, 4);

        pixel(f.x, f.y + 6, f.color, 4, 3);

        pixel(f.x, f.y + 2, "#ffdf83", 3, 3);

      }

    }

  });


  // PAPEL DEL RAMO

  if (progreso > 0.7) {

    pixel(68, 43, "#f5c5d8", 21, 3);

    pixel(72, 46, "#f5c5d8", 13, 9);

    pixel(75, 55, "#e6a2bd", 7, 5);

    pixel(75, 44, "#d65c91", 5, 3);

  }

}


// ANIMACIÓN DE 5 SEGUNDOS

function iniciarDibujo() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  canvas.classList.remove("mostrar");

  dibujarGatito();

  void canvas.offsetWidth;

  canvas.classList.add("mostrar");


  const duracion = 5000;

  const comienzo = performance.now();


  function animar(ahora) {

    const progreso = Math.min(
      (ahora - comienzo) / duracion,
      1
    );


    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );


    dibujarGatito();

    dibujarFlores(progreso);


    if (progreso < 1) {

      requestAnimationFrame(animar);

    }

  }


  requestAnimationFrame(animar);

}
