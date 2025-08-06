// Global variables
let users = [];
let nextId = 1;

// DOM elements
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const addBtn = document.getElementById('addBtn');
const usersList = document.getElementById('usersList');
const emptyMessage = document.getElementById('emptyMessage');

// Event listeners
addBtn.addEventListener('click', addUser);
nameInput.addEventListener('keypress', handleKeyPress);
ageInput.addEventListener('keypress', handleKeyPress);

// Functions
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addUser();
    }
}

function addUser() {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    
    // Validation
    if (!name || !age) {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
        return;
    }
    
    // Create new user object
    const newUser = {
        id: nextId++,
        name: name,
        age: age
    };
    
    // Add to users array
    users.push(newUser);
    
    // Clear input fields
    nameInput.value = '';
    ageInput.value = '';
    
    // Update display
    renderUsers();
    
    // Focus back to name input
    nameInput.focus();
}

function deleteUser(userId) {
    // Confirm deletion
    if (confirm('Haqiqatan ham bu foydalanuvchini o\'chirmoqchimisiz?')) {
        // Remove user from array
        users = users.filter(user => user.id !== userId);
        
        // Update display
        renderUsers();
    }
}

function renderUsers() {
    // Clear current list
    usersList.innerHTML = '';
    
    if (users.length === 0) {
        // Show empty message
        emptyMessage.classList.remove('hidden');
        return;
    }
    
    // Hide empty message
    emptyMessage.classList.add('hidden');
    
    // Create user cards
    users.forEach(user => {
        const userCard = createUserCard(user);
        usersList.appendChild(userCard);
    });
}

function createUserCard(user) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'user-card';
    
    // Create user info section
    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    
    // Create name element
    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.textContent = user.name;
    
    // Create age element
    const userAge = document.createElement('div');
    userAge.className = 'user-age';
    userAge.textContent = user.age;
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteUser(user.id));
    
    // Assemble the card
    userInfo.appendChild(userName);
    userInfo.appendChild(userAge);
    card.appendChild(userInfo);
    card.appendChild(deleteBtn);
    
    return card;
}

// Initialize the app
function init() {
    renderUsers();
    nameInput.focus();
}

// Start the application
init();