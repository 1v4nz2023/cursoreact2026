interface Person {
    name: string
}

interface User {
    uid: string
    username: string
}

function greet(person: Person): string{
    return `Hola ${person.name}`
}


const greet2 = (name:string):string =>{
    return `Hola ${name}`
}

const message = greet({ name: 'Ivan' });
const message2 = greet2('Vegeta')

console.log(message, message2);

function getUser() {
    return{
        uid:'ABC-123',
        username: 'El_papi123',
    };
}

const getUser2 = (user:User): User =>{
  return {
    uid: user.uid,
    username: user.username,
  }
}

const usuario = {
    uid : 'ABC-123',
     username : 'EL_xupapapi123',
}

const user = getUser();

const user2 = getUser2(usuario);

console.log(user, user2);

//Funcion flecha simplificado

const greet3 = (name:string):string =>  `Hola ${name}`
const getUSer3 = () => ({
    uid: 'ABC-123',
    username: 'El_papi23'
})

//Callback

const myNumbers: number[] = [1,2,3,4,5];

myNumbers.forEach((value)=>{
 console.log({value});
})