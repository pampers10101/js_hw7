document.addEventListener('DOMContentLoaded', function() {
    const clock = document.getElementById('clock');
    const hourHand = document.getElementById('hourHand');
    const minuteHand = document.getElementById('minuteHand');
    const secondHand = document.getElementById('secondHand');

    const centerX = clock.clientWidth / 2;
    const centerY = clock.clientHeight / 2;
    const markRadius = 175; 
    const numberRadius = 150;

    for (let i = 0; i < 60; i++) {
        const angle = i * 6 * Math.PI / 180;
        const mark = document.createElement('div');
        mark.className = 'minute-mark';
        const x = centerX + markRadius * Math.sin(angle);
        const y = centerY - markRadius * Math.cos(angle);
        mark.style.left = x + 'px';
        mark.style.top = y + 'px';
        if (i % 5 === 0) {
            mark.classList.add('hour-mark');
        }
        clock.appendChild(mark);
    }

    for (let num = 1; num <= 12; num++) {
        const angle = num * 30 * Math.PI / 180;
        const numberDiv = document.createElement('div');
        numberDiv.className = 'number';
        numberDiv.textContent = num;
        const x = centerX + numberRadius * Math.sin(angle);
        const y = centerY - numberRadius * Math.cos(angle);
        numberDiv.style.left = x + 'px';
        numberDiv.style.top = y + 'px';
        clock.appendChild(numberDiv);
    }

    function updateClock() {
        const now = new Date();
        const seconds = now.getSeconds();
        const minutes = now.getMinutes();
        const hours = now.getHours();

        const secondDeg = seconds * 6;
        const minuteDeg = minutes * 6 + seconds * 0.1;
        const hourDeg = (hours % 12) * 30 + minutes * 0.5;

        secondHand.style.transform = `rotate(${secondDeg}deg)`;
        minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
        hourHand.style.transform = `rotate(${hourDeg}deg)`;
    }
    updateClock();
    setInterval(updateClock, 1000);
});

//немного подсмотрел в инете как сделать деления между часами p. s. sorry