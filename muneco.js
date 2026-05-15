function iniciarMuneco() {


    let button = document.getElementById("b1");

    let imagen = document.getElementById('img');
    let imagen2 = document.getElementById('img2');
    let imagen3 = document.getElementById('img3');

    imagen.style.display = "block"; //estado inicial de las imagenes
    imagen2.style.display = "none";
    imagen3.style.display = "none";

    let fotoActual = 1; //variable de controle - guarda que la foto esta activa


    function cambiar() {

        if (fotoActual === 1) {
            imagen.style.display = "none";
            imagen2.style.display = "block";
            imagen3.style.display = "none";
            fotoActual = 2;

        } else if (fotoActual === 2) {
            imagen.style.display = "none";
            imagen2.style.display = "none";
            imagen3.style.display = "block";
            fotoActual = 3;

        } else {
            imagen.style.display = "block";
            imagen2.style.display = "none";
            imagen3.style.display = "none";
            fotoActual = 1;
        }
    }
    // ejecutar al clicar
    button.addEventListener("click", cambiar);
}

export { iniciarMuneco };