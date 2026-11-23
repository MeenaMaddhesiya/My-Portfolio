const STORAGE_KEY = 'expense_tracker';

export function saveExpenses(expenses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function loadExpenses() {
    const storedExpenses = localStorage.getItem(STORAGE_KEY);
    return storedExpenses ? JSON.parse(storedExpenses) : [];
}

export function deleteExpense(id) {
    const expenses = loadExpenses().filter((expense) => expense.id !== id);
    saveExpenses(expenses);
    return expenses;
}
