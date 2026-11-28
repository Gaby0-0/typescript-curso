"use strict";
(() => {
    // Tipos
    const batman = 'Bruce';
    const superman = 'Clark';
    const existe = false;
    console.log(existe, batman, superman);
    // Tuplas
    const parejaHeroes = [batman, superman];
    const villano = ['Lex Lutor', 5, true];
    console.log(parejaHeroes, villano);
    // Arreglos
    const aliados = ['Mujer Maravilla', 'Acuaman', 'San', 'Flash'];
    console.log(aliados);
    //Enumeraciones
    let fuerza;
    (function (fuerza) {
        fuerza[fuerza["acuaman"] = 0] = "acuaman";
        fuerza[fuerza["batman"] = 1] = "batman";
        fuerza[fuerza["flash"] = 5] = "flash";
        fuerza[fuerza["superman"] = 100] = "superman";
    })(fuerza || (fuerza = {}));
    const fuerzaAcuaman = fuerza.acuaman;
    const fuerzaBatman = fuerza.batman;
    const fuerzaFlash = fuerza.flash;
    const fuerzaSuperman = fuerza.superman;
    console.log(fuerzaAcuaman, fuerzaBatman, fuerzaFlash, fuerzaSuperman);
    // Retorno de funciones
    function activar_batiseñal() {
        return 'activada';
    }
    console.log("Batiseñal:" + activar_batiseñal());
    function pedir_ayuda() {
        console.log('Auxilio!!!');
    }
    pedir_ayuda();
    // Aserciones de Tipo
    const poder = '100';
    const largoDelPoder = poder.length;
    console.log(largoDelPoder);
})();
