const characterNames = ['Goku', 'Vegeta', 'Trunks']

const [, , trunks] = characterNames;

console.log({trunks});


const returnsArrayFn = () => {
    return ['ABC', 123] as const
}

const [letras,numeros] = returnsArrayFn();

console.log(letras, numeros+100)


// Ejercicio:  

const anonimousFunction = (alias:string) =>{
   console.log(alias)
}

const useState = (name:string) =>{

    const setName = (param:string) => {
        
        console.log(param)
    }
    

    return [name, setName] as const
}

const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"