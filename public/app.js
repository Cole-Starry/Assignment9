const btn = document.getElementById('Btn')
const jokeElement = document.getElementById('Joke')
const punchLineElement = document.getElementById('PunchLine')

btn.addEventListener('click', async () => {
        const response = await fetch('/api/v1/random-joke');
        const joke = await response.json();
        jokeElement.textContent = joke.joke;
        punchLineElement.textContent = joke.punchline;
});
