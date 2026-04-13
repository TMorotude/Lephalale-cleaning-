// script.js

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
      };

      fetch('/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(result => {
        document.getElementById('response').innerHTML = '<p style="color: green;">' + result.message + '</p>';
        contactForm.reset();
      })
      .catch(error => {
        document.getElementById('response').innerHTML = '<p style="color: red;">Error sending message. Please try again.</p>';
        console.error('Error:', error);
      });
    });
  }
});