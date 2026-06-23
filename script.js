const nameToZodiacMap = [
    "Leo",
    "Cancer",
    "Sagittarius",
    "Aquarius",
    "Gemini", // Or Virgo
    "Libra",  // Or Taurus
    "Pisces",
    "Capricorn",
    "Aries"
];





let butacc =   document.querySelector("#but");
let nameacc =  document.querySelector("#name");
let dateacc = document.querySelector("#birthday");


function getdata(sum){
    let str = nameToZodiacMap[sum-1];
    return str ;
}

function predict(e){
    e.preventDefault()

    const nametemp = nameacc.value;
    const date  = dateacc.value;


    let name = nametemp.toUpperCase();

    let length = name.length ;
    let num = 0 ;


    for(let i = 0 ; i < length ; i++){
        if(name[i] == 'A' || name[i] == 'J' || name[i] == 'S'){
            num = num + 1 ;
        }
        else if(name[i] == 'B' || name[i] == 'K' || name[i] == 'T'){
            num = num + 2 ;
        }
        else if(name[i] == 'C' || name[i] == 'L' || name[i] == 'U'){
            num = num + 3 ;
        }
        else if(name[i] == 'D' || name[i] == 'M' || name[i] == 'V'){
            num = num + 4 ;
        }
        else if(name[i] == 'E' || name[i] == 'N' || name[i] == 'W'){
            num = num + 5 ;
        }
        else if(name[i] == 'F' || name[i] == 'O' || name[i] == 'X'){
            num = num + 6 ;
        }
        else if(name[i] == 'G' || name[i] == 'P' || name[i] == 'Y'){
            num = num + 7 ;
        }
        else if(name[i] == 'H' || name[i] == 'Q' || name[i] == 'Z'){
            num = num + 8 ;
        }
        else if(name[i] == 'I' || name[i] == 'R' ){
            num = num + 9 ;
        }
        else{
            num = num ;
        }
    }

    // let sum = 0 ;

    // while(num > 0 ){
    //     let ld = num%10 ;
    //     sum = sum + ld ;
    //     num = Math.floor(num/10);
    // }
    // sum = Math.floor(sum);

    // Keep looping as long as 'num' is a double-digit number (10 or higher)
    while (num > 9) {
    let sum = 0;
    while (num > 0) {
        let ld = num % 10;
        sum = sum + ld;
        num = Math.floor(num / 10);
    }
    // Set num to the new sum so the loop can check if it needs to reduce again
    num = sum; 
    }

// Now 'num' is guaranteed to be a single digit between 1 and 9
let zodiacSign = getdata(num);
     

    

    // console.log(num);

    // console.log(sum);

    console.log(zodiacSign);
    let res = document.getElementById("result");
    res.style.color = "red";
    res.textContent = zodiacSign ;

}

butacc.addEventListener('click' , predict );