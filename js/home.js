document.getElementById('blog-btn').addEventListener('click', function(){

    window.location.href = "blog.html";
})


document.getElementById('donation-btn').addEventListener('click', function(){

    display('donation-section');
    btnBgColor('donation-btn');
})


document.getElementById('history-btn').addEventListener('click', function(){

    display('history-section');
    btnBgColor('history-btn');
})