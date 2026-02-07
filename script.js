let expenseName = document.getElementById('expense-name');
let expenseAmount = document.getElementById('expense-amount');
let addBtn = document.getElementById('add');
let subtractBtn = document.getElementById('subtract');
let totalAmount = document.getElementById('total');
let expenseList = document.getElementById('expense-list');
let msgPopup = document.getElementById('message');
let form = document.getElementById('expense-form')


let editIndex = null;

//use to load data from localStorage.
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
renderExpenses();

//it applies for both addBtn and Enter Key.
form.addEventListener('submit', (e) => {
    e.preventDefault(); // stops page reload

    const title = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    
    if (title === "" || amount <= 0) {
        errorMessage("It seems that you didn't fill title or amount");
        return;
    }
    
    if (editIndex === null) {
        //to get current time and date from getCurrentDateTime()
        const { date, time } = getCurrentDateTime();

        expenses.push({ title, amount, date, time });
    } else {
        // Update edited title, amount to the existing data that are present on clicked index.
        expenses[editIndex].title = title;
        expenses[editIndex].amount = amount;

        expenses[editIndex].date = getCurrentDateTime().date;
        expenses[editIndex].time = getCurrentDateTime().time;

        editIndex = null; 
        addBtn.textContent = 'add';
    }

    saveToLocalStorage(); //call function to save data in local storage.
    renderExpenses(); //refresh page imediately.
    clearInputs(); //clear inputs.
});


function errorMessage(message){
    msgPopup.style.display= 'block';
    msgPopup.textContent= message;

    setTimeout(()=>{
        msgPopup.textContent='';
        msgPopup.style.display='none';
    }, '3000')
}


function saveToLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}


function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;


    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.textContent = `${expense.title} - ₹${expense.amount}`;


        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => editExpense(index);


        li.innerHTML = `
        <div>
        <strong>${expense.title}</strong> - ₹${expense.amount}
        <div class='time'>
        ${expense.date}, ${expense.time}
            </div>
            </div>
            `;


        li.appendChild(editBtn);
        expenseList.appendChild(li);

        if (editIndex !== index) {
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteExpenses(index);
            li.appendChild(deleteBtn);
        }

        total += expense.amount;
    });

    totalAmount.textContent = total;
}


function editExpense(index) {
    expenseName.value = expenses[index].title;
    expenseAmount.value = expenses[index].amount;

    editIndex = index;
    addBtn.textContent = 'update';
    renderExpenses();
}


function deleteExpenses(index) {
    expenses.splice(index, 1);
    saveToLocalStorage();
    renderExpenses();
}


function clearInputs() {
    expenseName.value = '';
    expenseAmount.value = '';
}


function getCurrentDateTime() {
    const now = new Date();

    const date = now.toLocaleDateString('en-in', {
        day: '2-digit',
        month: 'short',
        year: "2-digit"
    });

    const time = now.toLocaleTimeString('en-in', {
        hour: '2-digit',
        minute: '2-digit'
    });

    return { date, time };
}