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

//--------------------------------------

function getTextFromElement(id) {

    const text = document.getElementById(id).innerText;
    return parseFloat(text);
}

function getInputValue(id) {

    const value = document.getElementById(id).value;
    return parseFloat(value);
}

function updateMainBalance(inputamount) {

    const mainBalance = getTextFromElement('balance');

    if (mainBalance < inputamount) {
        return -1;
    }

    const updateBalance = mainBalance - inputamount;

    document.getElementById('balance').innerText = updateBalance;
}

function updateDonationBalance(id, inputamount) {

    const donatedAmount = getTextFromElement(id);

    const updateBalance = donatedAmount + inputamount;

    document.getElementById(id).innerText = updateBalance;
}

