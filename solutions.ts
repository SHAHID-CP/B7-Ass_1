
//! Problem -1

type Tfilter= Array<number>
const filterEvenNumbers =(numbers : Tfilter) : Tfilter=>{
    return numbers.filter((num:number)=> num % 2 === 0)

}




//! Problem -2
const reverseString =(str: string) :string=>{
    return str.split("").reverse().join("")
}




//! Problem -3
type StringOrNumber = string | number;

const checkType =(value : StringOrNumber) : string=>{
    if(typeof value === "string"){
        return "String"
    } else if(typeof value === "number"){
        return "Number"
    } else{
        return "Unknown"
    }
    
}



//! Problem -4
const getProperty =<T,K extends keyof T>( obj : T, key : K) : T[K] =>{
    return obj[key]
}



//! Problem -5
interface Book{
    title: string;
    author: string;
    publishedYear: number;
}

interface IBookRes extends Book{
    isRead: boolean;
}


const toggleReadStatus =(book: Book) :IBookRes =>{
    return { ...book,isRead: true}
}




//! Problem -6
class Person{
    public name: string;
    public age: number

    constructor(name :string, age :number){
        this.name= name;
        this.age= age
    }
}

class Student extends Person{
    public grade: string;

    constructor(name: string, age: number, grade: string){
        super(name , age)
        this.grade= grade;
    }

    getDetails(): string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}




//! Problem -7
type TIntercec =Array<number>

const getIntersection= (arr1 :TIntercec , arr2 : TIntercec) : TIntercec=>{
    return arr1.filter( (value : number) => arr2.includes(value))
}

