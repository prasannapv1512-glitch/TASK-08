function digitalClock() {
    let currentTime = new Date();

    console.log(currentTime.toLocaleTimeString());
}

setInterval(digitalClock, 1000);