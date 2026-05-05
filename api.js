const urlUsers = 'https://jsonplaceholder.typicode.com/users';
const urlPosts = 'https://jsonplaceholder.typicode.com/posts';

async function carregarPostsAPI() {
    try {
        const response = await fetch(urlPosts);
        const posts = await response.json();
        const container = document.getElementById('posts-api-container');

        posts.slice(0, 3).forEach(post => {
            const div = document.createElement('div');
            div.className = 'post-card-api';
            div.innerHTML = <h3>${post.title}</h3><p>${post.body}</p>;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Erro ao carregar posts:', error);
    }
}

document.getElementById('btn-criar').addEventListener('click', () => {
    const titulo = document.getElementById('input-titulo').value;
    const texto = document.getElementById('input-texto').value;
    const feed = document.getElementById('feed-customizado');

    if (titulo && texto) {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = <h3>${titulo}</h3><p>${texto}</p>;
        
        feed.prepend(card);

        document.getElementById('input-titulo').value = '';
        document.getElementById('input-texto').value = '';
    }
});

document.getElementById('btn-carregar-usuarios').addEventListener('click', async () => {
    try {
        const response = await fetch(urlUsers);
        const users = await response.json();
        const lista = document.getElementById('usuarios-lista');
        
        lista.innerHTML = '';

        users.forEach(user => {
            console.log(Nome: ${user.name}, Email: ${user.email});

            const p = document.createElement('p');
            p.innerHTML = <strong>Nome:</strong> ${user.name} | <strong>Email:</strong> ${user.email};
            lista.appendChild(p);
        });
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
    }
});

carregarPostsAPI();