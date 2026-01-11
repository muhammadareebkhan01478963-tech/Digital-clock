function updateClock() {
    const now = new Date();

    let hrs = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    
    hrs = hrs < 10 ? "0" + hrs : hrs;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;

    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("min").innerHTML = min;
    document.getElementById("sec").innerHTML = sec;
}

setInterval(updateClock, 1000);
updateClock();
