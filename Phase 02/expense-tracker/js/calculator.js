export function calculateTotalIncome(expenses) {
    return expenses.reduce(
        (total, expense) => (expense.type === 'income' ? total + expense.amount : total),
        0,
    );
}

export function calculateTotalExpenses(expenses) {
    return expenses.reduce(
        (total, expense) => (expense.type === 'expense' ? total + expense.amount : total),
        0,
    );
}

export function calculateBalance(expenses) {
    return calculateTotalIncome(expenses) - calculateTotalExpenses(expenses);
}
