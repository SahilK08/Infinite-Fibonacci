document.addEventListener('DOMContentLoaded', () => {
    const countBtns = document.querySelectorAll('.count-btn');
    const valueBtns = document.querySelectorAll('.value-btn');
    const customCount = document.getElementById('custom-count');
    const customValue = document.getElementById('custom-value');

    // Grab both new buttons
    const generateCountBtn = document.getElementById('generate-count-btn');
    const generateValueBtn = document.getElementById('generate-value-btn');

    const displayBox = document.getElementById('display-box');
    const countBadge = document.getElementById('count-badge');

    // INDEPENDENT State Variables
    // By keeping them independent, we fix the bug where changing inputs back and forth 
    // broke state for the second click
    let currentCount = 10;
    let currentValue = null; // No default until they click a value preset or type one

    // Setup initial state for the Count section
    document.querySelector('.count-btn[data-value="10"]').classList.add('active');

    // 1. Group 1: Count Selection
    countBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            countBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            customCount.value = ''; // clear text box when button clicked
            currentCount = parseInt(btn.dataset.value, 10);
        });
    });

    customCount.addEventListener('input', (e) => {
        if (e.target.value && parseInt(e.target.value, 10) > 0) {
            countBtns.forEach(b => b.classList.remove('active'));
            currentCount = parseInt(e.target.value, 10);
        } else {
            // Default back to 10 if they clear the text box
            document.querySelector('.count-btn[data-value="10"]').click();
        }
    });

    // 2. Group 2: Value Selection
    valueBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            valueBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            customValue.value = ''; // clear text box when button clicked
            currentValue = parseInt(btn.dataset.value, 10);
        });
    });

    customValue.addEventListener('input', (e) => {
        if (e.target.value && parseInt(e.target.value, 10) > 0) {
            valueBtns.forEach(b => b.classList.remove('active'));
            currentValue = parseInt(e.target.value, 10);
        } else if (!e.target.value) {
            currentValue = null; // Blank it out if cleared
        }
    });

    // Extract fetching and DOM building to a reusable function
    async function fetchAndDisplay(url, buttonElement) {
        // Show generating state on the specific button that was clicked
        const originalText = buttonElement.innerHTML;
        buttonElement.innerHTML = '<span>Fetching from Python...</span>';
        buttonElement.disabled = true;

        try {
            // Fetch sequence from the FastAPI backend (using relative URL)
            const response = await fetch(url);

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || 'Failed to fetch sequence');
            }

            const data = await response.json();
            const sequenceLengths = data.sequence;

            // DocumentFragment is much faster for injecting many elements at once
            const fragment = document.createDocumentFragment();

            for (let i = 0; i < sequenceLengths.length; i++) {
                const val = sequenceLengths[i];

                const itemDiv = document.createElement('div');
                itemDiv.className = 'fib-item';

                // Add a slight cascade animation delay for the first 50 items
                if (i < 50) {
                    itemDiv.style.animationDelay = `${i * 0.02}s`;
                }

                const indexSpan = document.createElement('span');
                indexSpan.className = 'index';
                indexSpan.textContent = `${i + 1}.`;

                const valueSpan = document.createElement('span');
                valueSpan.className = 'value';
                valueSpan.textContent = val.toString();

                itemDiv.appendChild(indexSpan);
                itemDiv.appendChild(valueSpan);
                fragment.appendChild(itemDiv);
            }

            // Clear display and insert new elements
            displayBox.innerHTML = '';
            displayBox.appendChild(fragment);

            // Automatically scroll to the top of the box
            displayBox.scrollTop = 0;

            // Update the count badge
            countBadge.textContent = `${sequenceLengths.length} items`;

        } catch (error) {
            alert(`Error: ${error.message}`);
        } finally {
            // Always restore the button text and enabled state
            buttonElement.innerHTML = originalText;
            buttonElement.disabled = false;
        }
    }

    // Handle Generation Button for Count
    generateCountBtn.addEventListener('click', () => {
        if (!currentCount || currentCount <= 0) {
            alert('Please select or input a valid count.');
            return;
        }

        if (currentCount > 10000) {
            const proceed = confirm(`The Python server limits requests to 10,000 for stability.`);
            if (!proceed) return;
        }

        fetchAndDisplay(`/api/fibonacci?count=${currentCount}`, generateCountBtn);
    });

    // Handle Generation Button for Value
    generateValueBtn.addEventListener('click', () => {
        if (!currentValue || currentValue <= 0) {
            alert('Please select or input a valid max value.');
            return;
        }

        fetchAndDisplay(`/api/fibonacci/upto?max_value=${currentValue}`, generateValueBtn);
    });
});
