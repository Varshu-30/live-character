let text = document.getElementById("textInput");

function updateCounter() {

    let count = text.value.length;
    if(count>100)
    {
        text.style.color='red'
    }
    else
        {
        text.style.color='black'

        document.getElementById("counter").innerText = count + " / 100 characters";
    }
}
