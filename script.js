const form = document.getElementById("item-form");
const input = document.getElementById("item-input");
const list = document.getElementById("shopping-list");
const clearCompletedButton = document.getElementById("clear-completed");
const clearAllButton = document.getElementById("clear-all");

const STORAGE_KEY = "lista-de-compras";
let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function renderItems() {
  list.innerHTML = "";

  if (items.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "shopping-item";
    emptyState.textContent = "Sua lista está vazia. Adicione um item acima.";
    list.appendChild(emptyState);
    return;
  }

  items.forEach((item, index) => {
    const listItem = document.createElement("li");
    listItem.className = "shopping-item";

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.checked;
    checkbox.addEventListener("change", () => {
      items[index].checked = checkbox.checked;
      saveItems();
      renderItems();
    });

    const text = document.createElement("span");
    text.textContent = item.text;
    if (item.checked) {
      text.classList.add("completed");
    }

    label.appendChild(checkbox);
    label.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "item-actions";
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remover";
    removeButton.addEventListener("click", () => {
      items.splice(index, 1);
      saveItems();
      renderItems();
    });

    actions.appendChild(removeButton);
    listItem.appendChild(label);
    listItem.appendChild(actions);
    list.appendChild(listItem);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) {
    return;
  }

  items.push({ text: value, checked: false });
  input.value = "";
  saveItems();
  renderItems();
});

clearCompletedButton.addEventListener("click", () => {
  items = items.filter((item) => !item.checked);
  saveItems();
  renderItems();
});

clearAllButton.addEventListener("click", () => {
  if (!confirm("Tem certeza que deseja limpar toda a lista?")) {
    return;
  }
  items = [];
  saveItems();
  renderItems();
});

renderItems();
