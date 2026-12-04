document.addEventListener('DOMContentLoaded', () => {
    const transactionForm = document.getElementById('transactionForm');
    const transactionList = document.getElementById('transactionList');
    const balanceDisplay = document.getElementById('balance');
    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    function updateUI() {
        transactionList.innerHTML = '';
        let total = 0;

        transactions.forEach((t, index) => {
            total += t.amount;
            const li = document.createElement('li');
            li.className = t.amount >= 0 ? 'income' : 'expense';
            li.innerHTML = `
                <span>${t.description}</span>
                <span>${t.amount >= 0 ? '+' : ''}${t.amount.toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteTransaction(${index})">x</button>
            `;
            transactionList.appendChild(li);
        });

        balanceDisplay.innerText = `$${total.toFixed(2)}`;
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const description = document.getElementById('description').value;
        const amount = parseFloat(document.getElementById('amount').value);

        transactions.push({ description, amount });
        transactionForm.reset();
        updateUI();
    });

    window.deleteTransaction = (index) => {
        transactions.splice(index, 1);
        updateUI();
    };

    updateUI();
});
