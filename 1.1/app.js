// Класс для узла связного списка
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// Класс для линейного связного списка
class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  // Добавление узла в конец
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  // Удаление последнего узла
  removeLast() {
    if (!this.head) return;

    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
      return;
    }

    let current = this.head;
    while (current.next !== this.tail) {
      current = current.next;
    }
    current.next = null;
    this.tail = current;
  }

  // Получение массива значений для визуализации
  toArray() {
    const values = [];
    let current = this.head;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }
}

// Инициализация списка
const linkedList = new LinkedList();
const container = document.getElementById('linkedListContainer');

// Функция для обновления визуализации
function renderList() {
  container.innerHTML = '';
  linkedList.toArray().forEach((value) => {
    const nodeDiv = document.createElement('div');
    nodeDiv.className = 'node';
    nodeDiv.textContent = value;
    container.appendChild(nodeDiv);
  });
}

// Обработчики кнопок
document.getElementById('addButton').addEventListener('click', () => {
  const input = document.getElementById('nodeValue');
  const value = input.value.trim();
  if (value) {
    linkedList.append(value);
    renderList();
    input.value = '';
  }
});

document.getElementById('removeButton').addEventListener('click', () => {
  linkedList.removeLast();
  renderList();
});
