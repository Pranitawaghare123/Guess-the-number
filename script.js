 let i=0;
 let lives =6;
let valueToGuess=Math.floor(Math.random() * 100)
console.log(valueToGuess)
function check(){
    let guess=document.querySelector("#Guess-input").value
    if(valueToGuess == guess){
        let result=document.querySelector("#result")
        result.style.display="block"
        result.textContent=`${guess} correct number you have win the game ,still have ${lives} chance left🎉`
        document.querySelector("#Guess-input").disabled=true;
        document.querySelector(".Check").disabled=true;
          document.querySelector("#lives").style.display="none"
          document.querySelector("#Heading-two").style.display="none"
        return
    }
    else if (valueToGuess > guess){
        let heading=document.querySelector("#Heading-two")
        heading.style.display="block"
        heading.textContent="Value is bigger than this 😔" 
        let msg=document.querySelector("#lives")
        msg.style.display="block"
        msg.textContent=`${lives} chance left 😟`
        lives--;
        console.log(lives)

    }
    else if(valueToGuess < guess ){
       let heading=document.querySelector("#Heading-two")
        heading.style.display="block"
        heading.textContent="Value is lesser than this value 😔"
        let msg=document.querySelector("#lives")
        msg.style.display="block"
        msg.textContent=`${lives} chance left 😟`
        lives--;
        console.log(lives)
    }
     if (lives == 0){
        let result=document.querySelector("#result2")
        console.log(result)
        result.style.display="block"
        result.textContent=`lost the game ,${lives} chance left`
         document.querySelector("#Guess-input").disabled=true;
        document.querySelector(".Check").disabled=true;
        document.querySelector("#lives").style.display="none"

    }
}

