const postsContainer = document.getElementById('posts');
const button = document.getElementById('loadButton');

button.addEventListener('click', () => {
  button.disabled = true;
  button.textContent = 'Загрузка...';

  // Загружаем 10 постов
  fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка сети: ' + response.status);
      }
      return response.json(); // превращаем ответ в JSON
    })
    .then(posts => {
      // Очищаем контейнер на случай если в нем уже есть посты
      postsContainer.innerHTML = '';

      // Выводим посты
      posts.forEach(post => {
        const div = document.createElement('div');
        div.className = 'post';

        div.innerHTML = `
              <h2>${post.title}</h2>
              <p>${post.body}</p>
            `;

        postsContainer.appendChild(div);
      });
    })
    .catch(error => {
      postsContainer.innerHTML = `<p style="color:red;">Ошибка: ${error.message}</p>`;
    })
    .finally(() => {
      button.disabled = false;
      button.textContent = 'Загрузить посты';
    });
});
