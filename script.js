const input = document.getElementById('input');
const button = document.getElementById('button');
const result = document.getElementById('results');

if (input) {
    input.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            button.click();
        }
    });
}

button.addEventListener('click', async () => {
    const value = input.value.trim();
    result.innerHTML = '';

    if (value === '') {
        result.style.display = 'block';
        result.innerHTML = '<p>Please enter a GitHub username.</p>';
        return;
    }

    result.style.display = 'block';
    result.innerHTML = '<p id="loading">Loading...</p>';

    const url = `https://api.github.com/users/${value}`;
    const reposUrl = `https://api.github.com/users/${value}/repos`;

    try {
        const userResponse = await fetch(url);
        const userData = await userResponse.json();

        if (userData.message === 'Not Found') {
            result.innerHTML = '<p>User not found.</p>';
            return;
        }

        const reposResponse = await fetch(reposUrl);
        const reposData = await reposResponse.json();

        result.innerHTML = `
            <h2>${userData.login}</h2>
            <img src="${userData.avatar_url}" class="avatar" />
            <p>Followers: ${userData.followers}</p>
            <p>Following: ${userData.following}</p>
            <p>Public Repos: ${userData.public_repos}</p>
            <h3>Repos:</h3>
        `;

        if (reposData.length > 0) {
            const ul = document.createElement('ul');

            reposData.slice(0, 5).forEach(repo => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
                ul.appendChild(li);
            });

            result.appendChild(ul);
        } else {
            result.innerHTML += '<p>No repositories found.</p>';
        }

    } catch (error) {
        result.innerHTML = '<p>Error fetching data.</p>';
        console.error(error);
    }
});