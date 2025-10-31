


let titulo = document.getElementById("miTitulo")

titulo.textContent ="Hola desde JS";

const p= document.getElementById("parrafo")
p.style.color = "red";
p.style.fontSize = "20 px";

let boton = document.getElementById("miBoton");
boton.addEventListener("click", () => {
	alert("¡Boton presionado!");
})

let saludarBtn = document.getElementById("saludarBtn");
let tituloSaludo = document.getElementById("titulo-saludo");
let input = document.getElementById("nombre");

saludarBtn.addEventListener("click", () => {
	let nombre = input.value
	tituloSaludo.textContent = "Hola "+ nombre;
});

 let clics = 0;
  function contar() {
    clics++;
    document.getElementById("contador").innerText = "Clics: " + clics;
  }

  document.getElementById("agregarBTN").addEventListener("click", ()=>{

    let texto = document.getElementById("agregar").value;

    if (texto) {

      let li = document.createElement("li");
      li.textContent= texto;

      document.getElementById("milista").appendChild(li);
      document.getElementById("agregar").value= "";
    }

  })
  const imagen = document.getElementById("imagen")
  const botonCambiar = document.getElementById("cambiarBtn")
  const rutaimagen1 = "imagen-ejemmplo"
  const rutaimagen2 = "imagen-ejemploa.jfif"
  botonCambiar.addEventListener("click", () => {
imagen.src = rutaimagen2;

  })

document.getElementById("formulario").addEventListener("submit", (e) => {

    const nombre1 = document.getElementById("nombre1").value;
    const apellido = document.getElementById("apellido").value;
    const edad = parseInt(document.getElementById("edad").value);
    
    const mensaje = edad >= 18 ? "mayor de edad" : "menor de edad";
    alert(nombre1 + " " + apellido + ", eres " + mensaje);


  });

  const num1 = document.getElementById("num1");
  const num2 = document.getElementById("num2");
  const resultado = document.getElementById("resultado");

  function calcular(operacion) {
    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);
    let res;

    if (isNaN(a) || isNaN(b)) {
      res = "Por favor ingresa números válidos";
    } else {
      switch (operacion) {
        case "sumar": res = a + b; break;
        case "restar": res = a - b; break;
        case "multiplicar": res = a * b; break;
        case "dividir": res = b !== 0 ? a / b : "Error: división por cero"; break;
      }
    }

    resultado.textContent = "Resultado: " + res;


  }

  document.getElementById("sumar").addEventListener("click", () => calcular("sumar"));
  document.getElementById("restar").addEventListener("click", () => calcular("restar"));
  document.getElementById("multiplicar").addEventListener("click", () => calcular("multiplicar"));
  document.getElementById("dividir").addEventListener("click", () => calcular("dividir"));
