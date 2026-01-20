//letters 
const letters="abcdefghijklmnopqrstuvwxyz";
//array fron letters
let lettersAyyay=Array.from(letters);
//select letters comtainer
let generateLettrs=document.querySelector(".letters");

//generate letters
lettersAyyay.forEach(letter=>{

    //create span
    let span=document.createElement("span");
    //create textnode
    let spanText=document.createTextNode(letter);
    //add text node to span
    span.appendChild(spanText);
    //add claass name
    span.className='letter-box';
    //add span to main container
    

    generateLettrs.appendChild(span);
});

//generate words & categories
let words={
    programming:["html","query","python","pearl"],
    movies:[" four","fury","lord of rings"],
    famous:["ahmed zweil","farouk","magdy ycoup"],
    device:["computer","mobile","fan","phone"],
    names:["ahmed","mohamed","ali","garip","mamdoh","zain","hamed"],
    food:["burger","chicken","strips"],
    company:["lipton","bawady","mero","lamy"]
}

//generate 
let allKeys=Object.keys(words);
let randomnum=Math.floor(Math.random() * allKeys.length);
let randomnumName=allKeys[randomnum];
let randomeNamePropertry=words[randomnumName];

//

let randomValueNum=Math.floor(Math.random() * randomeNamePropertry.length);

let randomValueNumValue=randomeNamePropertry[randomValueNum];

//set category info 
document.querySelector(".game-info .category span").innerHTML=randomnumName;

//select the guess element
let theguessElementContainer=document.querySelector(".letters-guess");

//let chosenWordTOArray
let chosenWordTOArray=Array.from(randomValueNumValue);

//
chosenWordTOArray.forEach(letter=>{
    //create empty span
    let emptySpan=document.createElement("span");
    //if empty span
    if(emptySpan === ''){
        emptySpan.className="with-space";
    }
    

//appending
theguessElementContainer.appendChild(emptySpan);


});


//select guess spans
let selectedGuessSpan=document.querySelectorAll(".letters-guess span");

//set wrong-attemps
wrongAttemps=0;
//select the draw
let theDrawselected=document.querySelector(".hangman-draw");

//set correct attempts
correct=0;







//handle clicking
document.addEventListener("click", (e)=>{
    let theStatus=false;

    if(e.target.className==="letter-box"){
        e.target.classList.add("clicked");
    
    
//clickedLetter
let clickedLetter=e.target.innerHTML.toLowerCase();

//the chosen word
let theChosenWord=Array.from(randomValueNumValue.toLowerCase());
//set theStatus



//comparing letters
theChosenWord.forEach((wordLetter, wordIndex)=>{
    if(clickedLetter == wordLetter ){
        theStatus=true;

         console.log(`found at${wordIndex}`);
        //loop on guessspan
        selectedGuessSpan.forEach((span, spanIndex)=>{

            if(wordIndex === spanIndex){


                span.innerHTML = clickedLetter;

            }


        });    







    }






});
//outside the status
console.log(theStatus);
//if the letter is wrong
if(theStatus!==true){
    wrongAttemps++;
    theDrawselected.classList.add(`wrong-${wrongAttemps}`);

    //play sound success
    document.getElementById("fail").play();

    if(wrongAttemps === 8){

        endGame();
        generateLettrs.classList.add("finished");
    }

}
else{
        //play sound success
    document.getElementById("success").play();

    // 
    correct++;

    if(correct ===chosenWordTOArray.length){
        winingfigure();
        
    }



}



    }

});

//endgamefunction
function endGame(){
    //create div
    let endDiv=document.createElement("div");
    //create textnode
    let endNode=document.createTextNode(`Game Over, the Word is : ${randomValueNumValue}`);
    //append
    endDiv.appendChild(endNode);
    //classname
    endDiv.className='popup';
    document.body.appendChild(endDiv);





};

function winingfigure(){

//create div
    let winDiv=document.createElement("div");
    //create textnode
    let winNode=document.createTextNode("Good job , you are senior");
    //append
    winDiv.appendChild(winNode);
    //classname
    winDiv.className='wining';
    document.body.appendChild(winDiv);


};