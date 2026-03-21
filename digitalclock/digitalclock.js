function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    document.getElementById('clock-display').textContent = timeString;
    const dateString = now.toDateString();

    document.getElementById('date').textContent = dateString;

    let greeting = '';
    const body = document.body;
    body.classList.remove('morning', 'afternoon', 'evening', 'night'); 
    
    if (hours >= 5 && hours < 12) {
        body.classList.add('morning');
        greeting = 'Good Morning!';
    } else if (hours >= 12 && hours < 17) {
        body.classList.add('afternoon');
        greeting = 'Good Afternoon!';
    } else if (hours >= 17 && hours < 21) {
        body.classList.add('evening');
        greeting = 'Good Evening!';
    } else {
        greeting = 'Good Night!';
        body.classList.add('night');
    }
    document.getElementById('greeting').textContent = greeting;
}
updateClock();
setInterval(updateClock, 1000);
