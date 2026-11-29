const API_BASE = '/api';

const monthPicker = document.getElementById('monthPicker');
const expDateInput = document.getElementById('expDate');

// Set default date & current month
const today = new Date();
expDateInput.value = today.toISOString().split('T')[0];
monthPicker.value = today.toISOString().slice(0, 7);

function showAlert(message, type = 'success') {
    const box = document.getElementById('alertBox');
    box.textContent = message;
    box.className = `alert ${type}`;
    box.style.display = 'block';
    setTimeout(() => {
        box.style.display = 'none';
    }, 3500);
}

async function loadCategories() {
    const res = await fetch(`${API_BASE}/categories`);
    const categories = await res.json();

    const expCategory = document.getElementById('expCategory');
    const filterCategory = document.getElementById('filterCategory');

    expCategory.innerHTML = '';
    filterCategory.innerHTML = '<option value="ALL">All Categories</option>';

    categories.forEach(cat => {
        expCategory.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
        filterCategory.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
    });
}

async function loadSummary() {
    const [year, month] = monthPicker.value.split('-');
    const res = await fetch(`${API_BASE}/expenses/summary?month=${parseInt(month)}&year=${parseInt(year)}`);
    const data = await res.json();

    const totalSpent = Number(data.totalSpent || 0);
    let totalBudget = 0;

    const breakdownDiv = document.getElementById('budgetBreakdown');
    breakdownDiv.innerHTML = '';

    const entries = Object.entries(data.categories || {});
    if (entries.length === 0) {
        breakdownDiv.innerHTML = '<p style="color: #6b7280; font-size: 0.9rem;">No categories created yet.</p>';
    }

    entries.forEach(([name, info]) => {
        const spent = Number(info.spent || 0);
        const budget = Number(info.budget || 0);
        totalBudget += budget;

        const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
        const isOver = budget > 0 && spent > budget;

        breakdownDiv.innerHTML += `
            <div class="budget-item">
                <div class="budget-header">
                    <strong>${name}</strong>
                    <span>₹${spent.toFixed(2)} / ₹${budget.toFixed(2)}</span>
                </div>
                <div class="progress-bg">
                    <div class="progress-fill ${isOver ? 'over' : ''}" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
    });

    const remaining = totalBudget - totalSpent;
    document.getElementById('totalSpentDisplay').textContent = `₹${totalSpent.toFixed(2)}`;
    document.getElementById('totalBudgetDisplay').textContent = `₹${totalBudget.toFixed(2)}`;
    document.getElementById('remainingBudgetDisplay').textContent = `₹${remaining.toFixed(2)}`;
}

async function loadExpenses() {
    const selectedCat = document.getElementById('filterCategory').value;
    const url = selectedCat === 'ALL'
        ? `${API_BASE}/expenses`
        : `${API_BASE}/expenses/category/${selectedCat}`;

    const res = await fetch(url);
    const expenses = await res.json();

    const tbody = document.getElementById('expenseTableBody');
    tbody.innerHTML = '';

    if (expenses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#6b7280;">No expenses recorded yet.</td></tr>';
        return;
    }

    expenses.forEach(exp => {
        tbody.innerHTML += `
            <tr>
                <td>${exp.expenseDate}</td>
                <td>
                    <strong>${exp.title}</strong>
                    ${exp.notes ? `<div style="font-size:0.78rem; color:#6b7280;">${exp.notes}</div>` : ''}
                </td>
                <td><span class="badge">${exp.category.name}</span></td>
                <td><strong>₹${Number(exp.amount).toFixed(2)}</strong></td>
                <td><button class="delete-btn" onclick="deleteExpense(${exp.id})">Delete</button></td>
            </tr>
        `;
    });
}

document.getElementById('categoryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('catName').value;
    const monthlyBudget = parseFloat(document.getElementById('catBudget').value);

    const res = await fetch(`${API_BASE}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, monthlyBudget })
    });

    if (res.ok) {
        document.getElementById('categoryForm').reset();
        showAlert('Category added successfully!');
        await refreshAll();
    } else {
        const err = await res.json();
        showAlert(err.message || 'Failed to add category', 'error');
    }
});

document.getElementById('expenseForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const categoryId = document.getElementById('expCategory').value;
    if (!categoryId) {
        showAlert('Please create a category first.', 'error');
        return;
    }

    const payload = {
        title: document.getElementById('expTitle').value,
        amount: parseFloat(document.getElementById('expAmount').value),
        expenseDate: document.getElementById('expDate').value,
        notes: document.getElementById('expNotes').value
    };

    const res = await fetch(`${API_BASE}/expenses?categoryId=${categoryId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        document.getElementById('expTitle').value = '';
        document.getElementById('expAmount').value = '';
        document.getElementById('expNotes').value = '';
        showAlert('Expense recorded!');
        await refreshAll();
    } else {
        const err = await res.json();
        showAlert(err.message || 'Failed to add expense', 'error');
    }
});

async function deleteExpense(id) {
    const res = await fetch(`${API_BASE}/expenses/${id}`, { method: 'DELETE' });
    if (res.ok) {
        showAlert('Expense deleted.');
        await refreshAll();
    }
}

document.getElementById('filterCategory').addEventListener('change', loadExpenses);
monthPicker.addEventListener('change', loadSummary);

async function refreshAll() {
    await loadCategories();
    await loadSummary();
    await loadExpenses();
}

refreshAll();