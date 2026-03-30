function levelComplete(){
    // console.log("levelcomplete");
    let adcompleted = Math.floor(Math.random() * (2 - 0)) + 0;
    if(adcompleted == 1){
        console.log("IF  adcompleted next level proceed= "+adcompleted);

        proceedNextStage()
    }
    else{
        console.log("back to android interface");
        proceedNextStage() // remove when deploy
    }
}

function timeUp(){
    ("TimeUp1")
}

// used to exit game and go to main menu
function exitGame(){
    playSound('soundButton');
	togglePop(false);	
	stopAudio();
	stopGame();
	goPage('main');
}


