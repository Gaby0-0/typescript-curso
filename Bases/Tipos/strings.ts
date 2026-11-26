(()=>{ 

    const batman : string = 'Batman';
    const linternaverde : string = "linterna verde";
    const volcannegro : string = ` Héroe: volcan negro`; 


    console.log(`I'm ${batman}`);  
    console.log(batman.toUpperCase());

    console.log(batman[10]?.toLocaleUpperCase() || 'No está presente');
    


})()