function selectOption(option) {
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');
    const question = document.getElementById('question');
    const imageContainer = document.getElementById('image-container');

    if (option === 'yes') {
        question.textContent = '🎉 Yay! You made me the happiest! 💕';
        imageContainer.innerHTML = '<img src="celebration.gif" alt="Celebration">';
        yesButton.style.display = 'none';
        noButton.style.display = 'none';
    } else if (option === 'no') {
        question.textContent = 'Are you sure? 🥺';
        yesButton.style.width = window.innerWidth * 0.8 + 'px';
        yesButton.style.height = '60px';
        yesButton.style.fontSize = '24px';
        noButton.style.position = 'absolute';
        noButton.style.left = Math.random() * window.innerWidth + 'px';
        noButton.style.top = Math.random() * window.innerHeight + 'px';
    }
}