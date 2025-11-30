var body = document.querySelector('body');
var audio = new Audio();

function highlight(key){
   let presskey = document.querySelector(`[data-key="${key}"]`);
   if(presskey){
    presskey.classList.add("key-active");

    setTimeout(() =>{
         presskey.classList.remove("key-active")
    }, 150);
   }
}

body.addEventListener('keydown', (dets) => {

    console.log("Key pressed: ", dets.key);
    let key = dets.key.toUpperCase();

    highlight(key);

    if(key == 'Q'){
        audio.src = "./28.mp3"
        audio.play()
    }
    if(key == 'W'){
        audio.src = './29.mp3';
        audio.play();
    }
    if(key == 'E'){
        audio.src = './30.mp3';
        audio.play();
    }
    if(key == 'R'){
        audio.src = './31.mp3';
        audio.play();
    }
    if(key == 'T'){
        audio.src = './32.mp3';
        audio.play();
    }
    if(key == 'Y'){
        audio.src = './33.mp3';
        audio.play();
    }
    if(key == 'U'){
        audio.src = './34.mp3';
        audio.play();
    }
    if(key == 'I'){
        audio.src = './35.mp3';
        audio.play();
    }
    if(key == 'O'){
        audio.src = './36.mp3';
        audio.play();
    }
    if(key == 'P'){
        audio.src = './37.mp3';
        audio.play();
    }
    if(key == 'Z'){
        audio.src = './38.mp3';
        audio.play();
    }
    if(key == 'X'){
        audio.src = './39.mp3';
        audio.play();
    }
    if(key == 'C'){
        audio.src = './40.mp3';
        audio.play();
    }
    if(key == 'V'){
        audio.src = './41.mp3';
        audio.play();
    }
    if(key == 'B'){
        audio.src = './42.mp3';
        audio.play();
    }
    if(key == 'N'){
        audio.src = './43.mp3';
        audio.play();
    }
    if(key == 'M'){
        audio.src = './44.mp3';
        audio.play();
    }
    if(key == '2'){
        audio.src = './45.mp3';
        audio.play();
    }
    if(key == '3'){
        audio.src = './46.mp3';
        audio.play();
    }
    if(key == '5'){
        audio.src = './47.mp3';
        audio.play();
    }
    if(key == '6'){
        audio.src = './48.mp3';
        audio.play();
    }
    if(key == '7'){
        audio.src = './49.mp3';
        audio.play();
    }
    if(key == '9'){
        audio.src = './50.mp3';
        audio.play();
    }
    if(key == '0'){
        audio.src = './51.mp3';
        audio.play();
    }
    if(key == 'S'){
        audio.src = './52.mp3';
        audio.play();
    }
    if(key == 'D'){
        audio.src = './53.mp3';
        audio.play();
    }
    if(key == 'F'){
        audio.src = './54.mp3';
        audio.play();
    }
    if(key == 'H'){
        audio.src = './55.mp3';
        audio.play();
    }
    if(key == 'J'){
        audio.src = './56.mp3';
        audio.play();
    }

}
)