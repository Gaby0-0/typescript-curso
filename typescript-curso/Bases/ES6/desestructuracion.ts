(()=>{ 



    type Avengers={
        nick: string;
        ironman: string;
        vision: string;
        activo:boolean;
        poder: number;


    }

    const avengers ={
        nick: 'Samuel L. Jackson',
        ironman: 'Robert Downey Jr.',
        vision: 'Paul Bettany',
        activo:true,
        poder: 1500

    }

   // const {poder, vision} = avengers
    
   //console.log(poder.toFixed(2), visions.toUpperCase())

   const printAvenger = ({ironman, ...resto}:Avengers) =>{
    console.log(ironman, resto.nick)
   }

   // printAvenger(avengers);

   const avengersArr:[string, boolean, boolean] = ['Cap.América', true, true]

   const [capitan,ironman,num] = avengersArr;
   //console.log({ironman,capitan})

})()