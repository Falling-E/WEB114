/* Luke Myzer 12/11/2026 */

/* I tried to make this whole thing work a unique way but I couldnt get it to work so I gave up */
/* each button has its own settings */

const moods = {

    happyButton:{
            name:"Happy",
            bg: '#FFD700',
            text: '#05acc2',
            message: '"Happiness is not something ready made. It comes from your own actions."'
        },
    sadButton:{
        name:"Sad",
        bg: '#1E90FF',
        text: '#000000',
        message: '"I have great faith in fools; self-confidence my friends call it."'
        },
    angryButton:{
        name:"Angry",
        bg: '#FF0000', 
        text: '#000000',
        message: '"For every minute you are angry you lose sixty seconds of happiness."'
        },
    calmButton:{
        name:"Calm",
        bg: '#b0e2c9',
        text: '#d4a5d0',
        message: '"Calm mind brings inner strength and self-confidence, so that\'s very important for good health."'
        }
    }


/* if the buttons clicked then it changes the colors and text */
function handleMoodButtonClick(moodClick) {

    if (moodClick.target.classList.contains("mood-btn")) {


    var mood = moodClick.target.getAttribute("data-mood")
    var moodSettings = moods[mood]

    document.body.style.backgroundColor = moodSettings.bg
    
    document.getElementById("quote").textContent = moodSettings.message
    document.getElementById("title").textContent = moodSettings.name
    document.getElementById("title").style.color = moodSettings.text
    document.getElementById("quote").style.color = moodSettings.text
/* changes the colors of the page as well as the quotes and the title*/

    }
}

document.addEventListener("click", handleMoodButtonClick)
/* when its clicked the function is called */

/* Each button hjas its own settings like color and message. The function happens when you click the buttons. it uses the get element id to change the text and the colors.*/

