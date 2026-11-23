import {
    calculateBalance,
    calculateTotalExpenses,
    calculateTotalIncome,
} from './calculator.js';

const balanceElement = document.getElementById('total-balance');
const totalIncomeElement = document.getElementById('total-income');
const totalExpensesElement = document.getElementById('total-expenses');
const expenseListElement = document.getElementById('expense-table');

export function updateSummaryCard(expenses) {
    const balance = calculateBalance(expenses);
    const totalIncome = calculateTotalIncome(expenses);
    const totalExpenses = calculateTotalExpenses(expenses);

    balanceElement.textContent = `₹${balance.toFixed(2)}`;
    totalIncomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
    totalExpensesElement.textContent = `₹${totalExpenses.toFixed(2)}`;
}

export function renderExpenses(expenses, onDelete) {
    expenseListElement.replaceChildren();

    expenses.forEach((expense) => {
        const listItem = document.createElement('li');
        const details = document.createElement('div');
        const deleteButton = document.createElement('button');

        details.className = 'expense-details';

        const expenseDetails = [
            ['Expense Name', expense.title],
            ['Amount', `₹${expense.amount.toFixed(2)}`],
            ['Type', expense.type],
            ['Category', expense.category],
            ['Date', expense.date],
        ];

        expenseDetails.forEach(([label, value]) => {
            const detailLine = document.createElement('p');
            const detailLabel = document.createElement('strong');

            detailLabel.textContent = `${label}: `;
            detailLine.append(detailLabel, document.createTextNode(value));
            details.appendChild(detailLine);
        });

        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => onDelete(expense.id));

        listItem.append(details, deleteButton);
        expenseListElement.appendChild(listItem);
    });
}
