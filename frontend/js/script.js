document.getElementById('productForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const price = document.getElementById('price').value;
    const phone = document.getElementById('phone').value;
    const imagesInput = document.getElementById('images');
    
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('phone', phone);
    formData.append('category', 'general'); // Default category
    
    // Add each selected file
    for (let i = 0; i < imagesInput.files.length; i++) {
      formData.append('images', imagesInput.files[i]);
    }
  
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
  
      const data = await response.json();
      
      if (response.ok) {
        alert('Product listed successfully!');
        window.location.href = 'dashboard.html';
      } else {
        throw new Error(data.message || 'Failed to list product');
      }
    } catch (error) {
      console.error('Error:', error);
      document.getElementById('message').textContent = error.message;
    }
  });