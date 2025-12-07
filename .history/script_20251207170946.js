


const heading = document.getElementById("Heading")
let index = 0;
const messages = ["Biko Chere. Anyi na-aru ọrụ na ibe a.", "Veuillez Attendez. Cette page est en cours de construction.", "jọwọ duro. iwe yi ni labẹ ikole", "Don Allah jira. wannan shafi yana kan ginawa", "tafadhali subiri. ukurasa huu unaendelea kujengwa", "يرجى الانتظار. هذه الصفحة قيد الإنشاء", "xaaral. ñu ngi tabax xët wii", "Aguarde. Esta página está em construção.", "Por favor espere. Esta página está en construcción.", "እባክህ ጠብቅ ይህ ገጽ በመገንባት ላይ ነው።", "fadlan sug boggaan wuu socdaa"]


function changeText(index){
    heading.innerText = messages[index]
}

function resetIndex(){
    index = 0;
}


window.setInterval(() => {
    if (index < messages.length){
        changeText(index)
        index ++;
    }
    else{
        resetIndex()
    }

}, 3000)

// for each second that passes: change index of text, re render text

