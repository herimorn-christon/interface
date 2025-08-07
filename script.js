// Enhanced Invoice functionality
class InvoiceManager {
    constructor() {
        this.maxRows = 17; // Set your desired total rows
        this.init();
    }

    init() {
        this.generateQRCode();
        this.setupPrintFunctionality();
        this.addInteractivity();
        this.setupEditableFields();
        this.fillEmptyRows(); // Fill empty rows on load
    }

    fillEmptyRows() {
        const tbody = document.querySelector('.invoice-table tbody');
        if (!tbody) return;
        // Remove all existing empty rows
        tbody.querySelectorAll('.empty-row').forEach(row => row.remove());
        // Count current item rows
        const itemRows = tbody.querySelectorAll('tr:not(.empty-row)');
        const emptyNeeded = this.maxRows - itemRows.length;
        for (let i = 0; i < emptyNeeded; i++) {
            const tr = document.createElement('tr');
            tr.className = 'empty-row';
            tr.innerHTML = '<td></td><td></td><td></td><td></td><td></td><td></td>';
            tbody.appendChild(tr);
        }
    }

    generateQRCode() {
        const qrContainer = document.querySelector('.qr-placeholder');
        if (qrContainer) {
            qrContainer.innerHTML = this.createDetailedQRPattern();
        }
    }

    createDetailedQRPattern() {
        // Create a more realistic QR code pattern that matches the screenshot
        const qrData = [
            [1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,1],
            [1,0,1,1,1,0,1,1,0,1,0,1,1,0,1,1,1,0,1,1],
            [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,1],
            [1,0,0,0,0,0,1,1,0,0,1,1,1,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,1],
            [0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0],
            [1,1,0,1,0,1,1,1,1,0,1,0,1,1,0,1,0,1,1,0],
            [0,1,1,0,1,0,1,0,0,1,1,1,0,1,1,0,1,0,1,1],
            [1,0,1,1,0,1,0,1,1,0,0,1,1,0,1,1,0,1,0,0],
            [1,1,0,0,1,0,1,0,0,1,1,0,0,1,0,0,1,1,1,1],
            [0,0,0,0,0,0,0,0,1,0,1,1,1,0,1,0,0,1,0,0],
            [1,1,1,1,1,1,1,0,0,1,0,1,0,1,1,0,1,0,1,1],
            [1,0,0,0,0,0,1,0,1,0,1,0,1,0,0,1,0,1,0,0],
            [1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,1],
            [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,0,0,1,0],
            [1,0,1,1,1,0,1,1,0,1,1,0,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,0,1,1,0,1,1,0,1,0,1,0,1,0],
            [1,1,1,1,1,1,1,0,0,1,1,0,1,1,0,1,0,1,1,1]
        ];

        const size = 20;
        const cellSize = 120 / size;
        
        let svg = `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" style="background: white;">`;
        
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                if (qrData[i] && qrData[i][j]) {
                    svg += `<rect x="${j * cellSize}" y="${i * cellSize}" width="${cellSize}" height="${cellSize}" fill="black"/>`;
                }
            }
        }
        
        svg += '</svg>';
        return svg;
    }

    setupPrintFunctionality() {
        // Add print functionality
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                this.printInvoice();
            }
        });

        // Add print button if needed
        const printButton = document.createElement('button');
        printButton.textContent = 'Print Invoice';
        printButton.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 10px 20px;
            background: #007cba;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            z-index: 1000;
        `;
        printButton.addEventListener('click', () => this.printInvoice());
        document.body.appendChild(printButton);
    }

    printInvoice() {
        window.print();
    }

    addInteractivity() {
        // Add hover effects to table rows
        const tableRows = document.querySelectorAll('tbody tr:not(.empty-row)');
        tableRows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                row.style.backgroundColor = '#f0f8ff';
                row.style.transition = 'background-color 0.2s ease';
            });
            
            row.addEventListener('mouseleave', () => {
                row.style.backgroundColor = '';
            });
        });

        // Add subtle animations
        this.addLoadingAnimation();
    }

    addLoadingAnimation() {
        const container = document.querySelector('.invoice-container');
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 100);
    }

    setupEditableFields() {
        // Make certain fields editable on double-click
        const editableSelectors = [
            '.client-info p',
            '.invoice-box p',
            '.company-address p'
        ];

        editableSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.addEventListener('dblclick', () => {
                    this.makeEditable(element);
                });
                
                // Add visual hint for editable fields
                element.style.cursor = 'pointer';
                element.title = 'Double-click to edit';
            });
        });
    }

    makeEditable(element) {
        const originalText = element.textContent;
        const input = document.createElement('input');
        
        input.type = 'text';
        input.value = originalText;
        input.style.cssText = `
            width: 100%;
            border: 2px solid #007cba;
            padding: 2px 4px;
            font-size: ${window.getComputedStyle(element).fontSize};
            font-family: ${window.getComputedStyle(element).fontFamily};
            background: #fff;
            border-radius: 3px;
        `;

        element.replaceWith(input);
        input.focus();
        input.select();

        const saveEdit = () => {
            const newElement = document.createElement(element.tagName);
            newElement.textContent = input.value || originalText;
            newElement.className = element.className;
            newElement.style.cssText = element.style.cssText;
            
            // Re-add event listeners
            newElement.addEventListener('dblclick', () => {
                this.makeEditable(newElement);
            });
            newElement.style.cursor = 'pointer';
            newElement.title = 'Double-click to edit';
            
            input.replaceWith(newElement);
        };

        const cancelEdit = () => {
            const newElement = document.createElement(element.tagName);
            newElement.textContent = originalText;
            newElement.className = element.className;
            newElement.style.cssText = element.style.cssText;
            
            newElement.addEventListener('dblclick', () => {
                this.makeEditable(newElement);
            });
            newElement.style.cursor = 'pointer';
            newElement.title = 'Double-click to edit';
            
            input.replaceWith(newElement);
        };

        input.addEventListener('blur', saveEdit);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveEdit();
            } else if (e.key === 'Escape') {
                cancelEdit();
            }
        });
    }

    // Method to update invoice data programmatically
    updateInvoiceData(data) {
        if (data.clientName) {
            const clientNameElement = document.querySelector('.client-info p:first-child');
            if (clientNameElement) clientNameElement.textContent = data.clientName;
        }
        
        if (data.invoiceNumber) {
            const invoiceNumberElement = document.querySelector('.invoice-box p:first-child');
            if (invoiceNumberElement) invoiceNumberElement.textContent = `INVOICE NO: ${data.invoiceNumber}`;
        }
        
        if (data.date) {
            const dateElement = document.querySelector('.invoice-box p:last-child');
            if (dateElement) dateElement.textContent = `DATE: ${data.date}`;
        }
    }

    // Method to add new invoice items
    addInvoiceItem(itemData) {
        const tbody = document.querySelector('tbody');
        // Insert before the first empty row, or at the end if none
        const firstEmptyRow = tbody.querySelector('.empty-row');
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${itemData.code || ''}</td>
            <td>${itemData.description || ''}</td>
            <td>${itemData.quantity || ''}</td>
            <td>${itemData.tax || ''}</td>
            <td>${itemData.unitPrice || ''}</td>
            <td>${itemData.totalPrice || ''}</td>
        `;
        if (firstEmptyRow) {
            tbody.insertBefore(newRow, firstEmptyRow);
        } else {
            tbody.appendChild(newRow);
        }
        // Add hover effect to new row
        newRow.addEventListener('mouseenter', () => {
            newRow.style.backgroundColor = '#f0f8ff';
            newRow.style.transition = 'background-color 0.2s ease';
        });
        newRow.addEventListener('mouseleave', () => {
            newRow.style.backgroundColor = '';
        });
        this.fillEmptyRows(); // Refill empty rows after adding
    }

    // Method to calculate totals
    calculateTotals() {
        const rows = document.querySelectorAll('tbody tr:not(.empty-row)');
        let totalExcl = 0;
        let totalTax = 0;
        let itemCount = 0;

        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 6 && cells[5].textContent.trim()) {
                const totalPrice = parseFloat(cells[5].textContent) || 0;
                totalExcl += totalPrice;
                itemCount++;
            }
        });

        const totalIncl = totalExcl + totalTax;

        // Update totals in the UI
        const totalRows = document.querySelectorAll('.total-row');
        if (totalRows[0]) totalRows[0].querySelector('span:last-child').textContent = totalExcl.toFixed(2);
        if (totalRows[1]) totalRows[1].querySelector('span:last-child').textContent = totalIncl.toFixed(2);
        if (totalRows[2]) totalRows[2].querySelector('span:last-child').textContent = totalTax.toFixed(2);
        if (totalRows[3]) totalRows[3].querySelector('span:last-child').textContent = totalIncl.toFixed(2);
        if (totalRows[4]) totalRows[4].querySelector('span:last-child').textContent = itemCount.toString();
        if (totalRows[5]) totalRows[5].querySelector('span:last-child').textContent = `${(totalIncl/1000).toFixed(2)}E`;
    }
}

// Initialize the invoice manager when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const invoiceManager = new InvoiceManager();
    
    // Make it globally accessible
    window.invoiceManager = invoiceManager;
    
    // Auto-calculate totals
    invoiceManager.calculateTotals();
    invoiceManager.fillEmptyRows(); // Ensure empty rows are filled on load
    
    console.log('Invoice template loaded successfully!');
    console.log('Features:');
    console.log('- Double-click on client info, invoice details, or company address to edit');
    console.log('- Use Ctrl+P or click the Print button to print');
    console.log('- Hover over table rows for visual feedback');
    console.log('- Use invoiceManager.addInvoiceItem() to add new items');
    console.log('- Use invoiceManager.updateInvoiceData() to update invoice details');
});