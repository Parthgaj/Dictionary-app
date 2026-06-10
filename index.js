//The audio functioning does not work for this app because the audio source given by the api is just the wekipide website redirect
const input = document.getElementById("input");

async function getMeaning(){
    const word = input.value;
    displayResult.innerHTML = "";
    if(word == ""){
        console.error("Enter a word please");
        displayResult.textContent = "The Input field cannot be empty";
    }
    else{
        try{
            const api = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
            const response = await fetch(api);
            const result = await response.json();
            console.log(result)
            
            if (result.title === "No Definitions Found") {
                document.getElementById("displayResult").innerHTML =
                    `<div style="color: red;">${result.message}</div>`;
                return;
            }
            else{
                let def = result[0].meanings[0].definitions[0].definition;
                let synom =  result[0].meanings[0].synonyms[0];
                let partOfSph =  result[0].meanings[0].partOfSpeech;
                let audioUrl =  result[0].phonetics[0].audio;
                
                
                const displayResult = `<ul>
                                        <li>Definition: ${def}</li>
                                        <li>Synonyms: ${synom == ""? "None": synom}</li>
                                        <li>Part of Speech: ${partOfSph}</li>
                                    </ul>
                                    `
            
                if(audioUrl){
                    const audioElement =`<button id="audioBtn">Play Audio</button>
                    <audio id="audio-player" controls style="display: none;"></audio>`

                document.getElementById("audioDiv").innerHTML = audioElement;

                setTimeout(()=>{
                    const audio = document.getElementById("audioBtn")
                    const audioPlayer = document.getElementById("audio-player"); 
                        if(audio && audioPlayer){
                            audioBtn.addEventListener("click", () => {
                                audioPlayer.src = audioUrl;
                                audioPlayer.play();
                            });
                        }
                    }
                    )
                }
                else{
                    document.getElementById("audioDiv").innerHTML = "😭 Sry no Audio available for this word";
                }
                document.getElementById("displayResult").innerHTML = displayResult;
                }
            }
        
             catch(e){
                 console.error(e, "Error");
             }
    }
}