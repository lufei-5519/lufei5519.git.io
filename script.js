const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement('li');
  item.className = 'flex items-center justify-between bg-gray-100 p-2 rounded';
  item.innerHTML = `
    <span class="flex-1">${text}</span>
    <button class="text-green-500 hover:underline done-btn">完成</button>
    <button class="text-red-500 hover:underline delete-btn">删除</button>
  `;

  list.appendChild(item);
  input.value = '';
});

list.addEventListener('click', (e) => {
  if (e.target.classList.contains('done-btn')) {
    e.target.previousElementSibling.classList.toggle('line-through');
  } else if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
  }
});
