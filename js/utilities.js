function display(id) {

    document.getElementById('donation-section').classList.add('hidden');
    document.getElementById('history-section').classList.add('hidden');


    document.getElementById(id).classList.remove('hidden');
}


function btnBgColor(id) {

    document.getElementById('donation-btn').classList.remove('bg-[#B4F461]');
    document.getElementById('history-btn').classList.remove('bg-[#B4F461]');


    document.getElementById(id).classList.add('bg-[#B4F461]');
}

function getTextFromElement(id){

    const text = document.getElementById(id).innerText;
    return parseFloat(text);
}

function getInputValue(id){

    const value = document.getElementById(id).value;
    return parseFloat(value);
}