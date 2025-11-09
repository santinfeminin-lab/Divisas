class Divisa{
    constructor(i, p) {
       this.ingreso = i;
       this.pais = p;
    }

    imagen(){
        let img = "";
        switch (this.pais) {
            case "Dolar":
                img = "IMG/US.jpg";
                break;
            case "Euro":
                img = "IMG/ALE.jpg";
                break;
            case "Yen":
                img = "IMG/CHI.jpg"
                break;
            case "Yuan":
                img = "IMG/JAP.jpg"
                break;
        }

        return img;
  }                                                
    convertir() {
        let r = "";
        switch (this.pais) {
            case "Dolar":
                r = `$  ${(this.ingreso / 18.58).toFixed(3)}  USD`;
                break;
            case "Euro":
                r = `€  ${(this.ingreso / 21.43).toFixed(3)}  EUR`;
                break;
            case "Yen":
                r = `¥  ${(this.ingreso / 0.12).toFixed(3)}  JPY`;
                break;
            case "Yuan":
                r = `¥  ${(this.ingreso / 2.61).toFixed(3)}  CNY`;
                break;
        }

        return r;
  }
}

document.getElementById('formulario').addEventListener('submit', function(e){
    e.preventDefault();

    const ingreso = parseFloat(document.getElementById('dinero').value);
    const pais = document.getElementById('moneda').value;

    const objResultado = new Divisa(ingreso, pais);

    document.getElementById('resultado').innerHTML = objResultado.convertir();
    document.getElementById('IMGPais').src = objResultado.imagen();

});