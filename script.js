document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const itemNameInput = document.getElementById('itemName');
    const itemQtyInput = document.getElementById('itemQty');
    const inventoryBody = document.getElementById('inventoryBody');
    const viewToggle = document.getElementById('viewToggle');
    const inventoryTable = document.getElementById('inventoryTable');

    // Toggle Table Visibility
    viewToggle.addEventListener('change', () => {
        inventoryTable.style.display = viewToggle.checked ? 'table' : 'none';
    });

    // Add New Item
    submitBtn.addEventListener('click', () => {
        const name = itemNameInput.value.trim();
        const qty = itemQtyInput.value.trim();

        if (name === '' || qty === '') {
            alert("Please fill in both fields");
            return;
        }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${name}</td>
            <td class="qty-cell">${qty}</td>
        `;

        inventoryBody.appendChild(row);

        // Clear inputs
        itemNameInput.value = '';
        itemQtyInput.value = '';
    });

    // Handle Double Click to Edit Quantity
    inventoryBody.addEventListener('dblclick', (e) => {
        if (e.target.classList.contains('qty-cell')) {
            const cell = e.target;
            const currentVal = cell.innerText;

            // Create an input field
            const input = document.createElement('input');
            input.type = 'number';
            input.value = currentVal;
            input.className = 'edit-input';

            // Replace text with input
            cell.innerText = '';
            cell.appendChild(input);
            input.focus();

            // Function to save value
            const saveValue = () => {
                const newVal = input.value;
                cell.innerText = newVal !== '' ? newVal : currentVal;
            };

            // Save on blur (click away) or Enter key
            input.addEventListener('blur', saveValue);
            input.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    saveValue();
                }
            });
        }
    });
});