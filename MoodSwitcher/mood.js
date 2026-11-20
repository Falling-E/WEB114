/* Luke Myzer 11/19/2026 */

const moods = {

    happyButton:{
            name:"Happy",
            bg: '#FFD700',
            text: '#05acc2',
            message: 'Warm smiles and the suns kisses!'
        },
    sadButton:{
        name:"Sad",
        bg: '#1E90FF',
        text: '#000000',
        message: 'A little rain never hurt anyone!'
        },
    angryButton:{
        name:"Angry",
        bg: '#FF0000', 
        text: '#000000',
        message: 'im seeing red!'
        },
    calmButton:{
        name:"Calm",
        bg: '#b0e2c9',
        text: '#d4a5d0',
        message: 'Take a deep breath and relax!'
        }
    }

var title = document.getElementById("title")
var quote = document.getElementById("quote")

function handleMoodButtonClick(moodClick) {

    if (moodClick.target.classList.contains("mood-btn")) {

    var mood = moodClick.target.getAttribute("data-mood")
    var moodSettings = moods[mood]

    document.body.style.backgroundColor = moodSettings.bg
    
    document.getElementById("quote").textContent = moodSettings.message
    document.getElementById("title").textContent = moodSettings.name
    document.getElementById("title").style.color = moodSettings.text
    document.getElementById("quote").style.color = moodSettings.text

    }
}

document.addEventListener("click", handleMoodButtonClick)
