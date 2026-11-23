import { deleteExpense, loadExpenses, saveExpenses } from './storage.js';
import { renderExpenses, updateSummaryCard } from './ui.js';

const expenseForm = document.getElementById('expense-form');
const searchFilter = document.getElementById('filter-search');
const typeFilter = document.getElementById('filter-type');
const categoryFilter = document.getElementById('filter-category');
const resetFilterButton = document.getElementById('reset-filter');

function getFilteredExpenses(expenses) {
    const searchText = searchFilter.value.trim().toLowerCase();
    const selectedType = typeFilter.value;
    const selectedCategory = categoryFilter.value;

    return expenses.filter((expense) => {
        const matchesSearch = !searchText
            || expense.title.toLowerCase().includes(searchText)
            || expense.category.toLowerCase().includes(searchText);
        const matchesType = selectedType === 'all' || expense.type === selectedType;
        const matchesCategory = selectedCategory === 'all' || expense.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;
    });
}

function renderApp(expenses) {
    updateSummaryCard(expenses);
    renderExpenses(getFilteredExpenses(expenses), handleDeleteExpense);
}

function handleDeleteExpense(id) {
    renderApp(deleteExpense(id));
}

expenseForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(expenseForm);
    const expense = {
        id: Date.now(),
        title: formData.get('expense-name').trim(),
        amount: Number(formData.get('expense-amount')),
        type: formData.get('expense-type'),
        category: formData.get('expense-category'),
        date: formData.get('expense-date'),
    };

    const expenses = loadExpenses();
    expenses.push(expense);
    saveExpenses(expenses);
    renderApp(expenses);
    expenseForm.reset();
});

[searchFilter, typeFilter, categoryFilter].forEach((filter) => {
    filter.addEventListener('input', () => renderApp(loadExpenses()));
});

resetFilterButton.addEventListener('click', () => {
    searchFilter.value = '';
    typeFilter.value = 'all';
    categoryFilter.value = 'all';
    renderApp(loadExpenses());
});

renderApp(loadExpenses());
