(() => {

    // Tipos
    const batman:string = 'Bruce';
    const superman:string = 'Clark';
  
    const existe:boolean = false;
    console.log(existe,batman,superman);
  
    // Tuplas
    const parejaHeroes:[string,string] = [batman,superman];

    const villano :[string,number,boolean]= ['Lex Lutor',5,true];
    console.log(parejaHeroes,villano);
  
    // Arreglos
    const aliados:string[] = ['Mujer Maravilla','Acuaman','San', 'Flash'];
    console.log(aliados);
  
    //Enumeraciones
    enum fuerza {
      acuaman = 0,
      batman =1,
      flash = 5,
      superman = 100
    }
    const fuerzaAcuaman:fuerza = fuerza.acuaman;
    const fuerzaBatman:fuerza = fuerza.batman;
    const fuerzaFlash:fuerza = fuerza.flash;
    const fuerzaSuperman:fuerza = fuerza.superman;
    console.log(fuerzaAcuaman,fuerzaBatman,fuerzaFlash,fuerzaSuperman);
   
  
    // Retorno de funciones
    function activar_batiseñal():string{
      return 'activada';
    }
    console.log("Batiseñal:"+ activar_batiseñal());
  
    function pedir_ayuda():void{
      console.log('Auxilio!!!');
    }

    pedir_ayuda();
  
    // Aserciones de Tipo
    const poder: any = '100';
    const largoDelPoder:number = (poder as string).length;
    console.log( largoDelPoder );

  })()
  
  