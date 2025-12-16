    // Move this to the TOP of the file (before DOMContentLoaded)
    function handleVerification(id, status) {
    let requests = JSON.parse(localStorage.getItem('verificationRequests')) || [];
    
    // Update all instances of the product with this ID
    requests = requests.map(request => {
        if (request.id == id) {
            return {...request, status};
        }
        return request;
    });
    
    localStorage.setItem('verificationRequests', JSON.stringify(requests));
    
    // Update the UI immediately
    const statusElement = document.querySelector(`#status-${id} .status`);
    if (statusElement) {
        statusElement.textContent = status.charAt(0).toUpperCase() + status.slice(1);
        statusElement.className = `status ${status}`;
    }
    
    // Update action buttons
    const actionCell = document.querySelector(`#action-${id}`);
    if (actionCell) {
        actionCell.innerHTML = `
            <span class="action-completed">${status.charAt(0).toUpperCase() + status.slice(1)}</span>
        `;
    }
}


    document.addEventListener('DOMContentLoaded', () => {
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!user || user.role !== 'agent') {
            window.location.href = 'login.html';
            return;
        }

        // Add expertise validation
        if (!user.expertise) {
            alert('Agent expertise not found!');
            return;
        }

        const requests = JSON.parse(localStorage.getItem('verificationRequests') || "[]");
        
        const filteredRequests = requests.filter(request => {
            // Add null checks for request properties
            if (!request?.category || !request?.status) return false;
            
            return request.category.toLowerCase() === user.expertise.toLowerCase() && 
                request.status === 'pending';
        });

    const tbody = document.getElementById('product-list');
       tbody.innerHTML = filteredRequests.map(product => `
    <tr>
        <td><img src="${product.image || ''}" class="product-img" onerror="this.style.display='none'"></td>
        <td>${product.name || 'N/A'}</td>
        <td>₹${(product.price ? parseInt(product.price).toLocaleString('en-IN') : '0')}</td>
        <td>${product.phone || 'N/A'}</td>
        <td id="status-${product.id}">
            <span class="status ${product.status}">${product.status.charAt(0).toUpperCase() + product.status.slice(1)}</span>
        </td>
        <td id="action-${product.id}">
            ${product.status === 'pending' ? `
                <button class="btn-approve" onclick="handleVerification(${product.id}, 'approved')">Approve</button>
                <button class="btn-reject" onclick="handleVerification(${product.id}, 'rejected')">Reject</button>
            ` : `<span class="action-completed">${product.status.charAt(0).toUpperCase() + product.status.slice(1)}</span>`}
        </td>
    </tr>
`).join('');
    });