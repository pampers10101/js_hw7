document.addEventListener('DOMContentLoaded', function () {
    const field = document.getElementById('field');
    const ball = document.getElementById('ball');
    const fieldWidth = field.clientWidth;
    const fieldHeight = field.clientHeight;
    const ballSize = 100;

    field.addEventListener('click', function (e) {
        const rect = field.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        let newLeft = clickX - ballSize / 2;
        let newTop = clickY - ballSize / 2;

        newLeft = Math.max(0, Math.min(newLeft, fieldWidth - ballSize));
        newTop = Math.max(0, Math.min(newTop, fieldHeight - ballSize));
        ball.style.left = newLeft + 'px';
        ball.style.top = newTop + 'px';
    });
});