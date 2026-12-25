document.getElementById('blog-btn').addEventListener('click', function () {

    window.location.href = "blog.html";
})


document.getElementById('donation-btn').addEventListener('click', function () {

    display('donation-section');
    btnBgColor('donation-btn');
})


document.getElementById('history-btn').addEventListener('click', function () {

    display('history-section');
    btnBgColor('history-btn');
})


//noakhali donation

document.getElementById('btn-noakhali-donation').addEventListener('click', function () {

    const inputAmount = getInputValue('input-amount-noakhali');

    if (isNaN(inputAmount) || parseFloat(inputAmount) <= 0) {
        
        alert('Failed');
        return;
    }

      if (updateMainBalance(inputAmount) === -1) {
        
        alert('Failed');
        return;
    }

    // updateMainBalance(inputAmount); no need... validation ar somy run hya jasse vul hyle return kore, na hole condition ta akbar run hosse mane amar function ta choltase. so ak dhil a 2 pakhi...

    updateDonationBalance("noakhali-donated-amount", inputAmount);


    const div = document.createElement('div');

    div.innerHTML = `
    
           <div class="p-8 rounded-2xl border border-black/10">
                <h2 class="font-bold text-xl">${inputAmount} Taka is Donated for Flood at Noakhali, Bangladesh</h2>
                <div class="font-light text-[#111111]/70">${new Date()}</div>
            </div>

        `;
    document.getElementById('history-section').appendChild(div);

    //modal update

    document.getElementById('modal-amount').innerText = inputAmount;
    my_modal_1.showModal();
})

//feni donation

document.getElementById('btn-feni-donation').addEventListener('click', function () {

    const inputAmount = getInputValue('input-amount-feni');

    if (isNaN(inputAmount) || parseFloat(inputAmount) <= 0) {
        
        alert('Failed');
        return;
    }

      if (updateMainBalance(inputAmount) === -1) {
        
        alert('Failed');
        return;
    }

    // updateMainBalance(inputAmount);
    updateDonationBalance("feni-donated-amount", inputAmount);


    const div = document.createElement('div');

    div.innerHTML = `
    
           <div class="p-8 rounded-2xl border border-black/10">
                <h2 class="font-bold text-xl">${inputAmount} Taka is Donated for Flood Relief in Feni, Bangladesh</h2>
                <div class="font-light text-[#111111]/70">${new Date()}</div>
            </div>

        `;
    document.getElementById('history-section').appendChild(div);

    //modal update

    document.getElementById('modal-amount').innerText = inputAmount;
    my_modal_1.showModal();
})

// quota donation

document.getElementById('btn-quota-donation').addEventListener('click', function () {

    const inputAmount = getInputValue('input-amount-quota');

    if (isNaN(inputAmount) || parseFloat(inputAmount) <= 0) {
        
        alert('Failed');
        return;
    }

      if (updateMainBalance(inputAmount) === -1) {
        
        alert('Failed');
        return;
    }

    // updateMainBalance(inputAmount);
    updateDonationBalance("quota-donated-amount", inputAmount);


    const div = document.createElement('div');

    div.innerHTML = `
    
           <div class="p-8 rounded-2xl border border-black/10">
                <h2 class="font-bold text-xl">${inputAmount} Taka is Donated for Injured in the Quota Movement, Bangladesh</h2>
                <div class="font-light text-[#111111]/70">${new Date()}</div>
            </div>

        `;
    document.getElementById('history-section').appendChild(div);

    //modal update

    document.getElementById('modal-amount').innerText = inputAmount;
    my_modal_1.showModal();
})

