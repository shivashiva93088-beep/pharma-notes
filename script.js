// JAVASCRIPT FILE: This file adds interactivity to our website
// All buttons, clicks, and interactive features are controlled here

// Wait for webpage to fully load before running JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. GET THE BUY BUTTON
    // We find the button by its ID and store it in a variable
    const buyButton = document.getElementById('buyButton');
    
    // 2. ADD CLICK FUNCTION TO BUTTON
    // When someone clicks the button, this function runs
    buyButton.addEventListener('click', function() {
        
        // Show success message
        showSuccessMessage();
        
        // Show alert popup
        // This is a simple popup that appears on screen
        alert('🎉 Thank you for your interest!\n\nThis is a demonstration website.\nNo real payment is processed.\n\nYour order would normally proceed to checkout here.');
        
        // Log to console (for developers to see)
        console.log('Buy Now button clicked - Pharmacology notes selected');
    });
    
    // 3. SUCCESS MESSAGE FUNCTION
    function showSuccessMessage() {
        // Create a new div element for the message
        const messageDiv = document.createElement('div');
        
        // Add CSS styles to make it look like a notification
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        
        // Add custom animation for the message
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        // Set the text of our message
        messageDiv.textContent = '✅ Added to cart! Proceeding to checkout...';
        
        // Add the message to the webpage
        document.body.appendChild(messageDiv);
        
        // Remove the message after 3 seconds
        setTimeout(function() {
            messageDiv.remove();
        }, 3000);
    }
    
    // 4. ADD HOVER EFFECT TO ALL BENEFIT ITEMS
    // This makes the benefit cards interactive
    const benefitItems = document.querySelectorAll('.benefit-item');
    
    benefitItems.forEach(function(item) {
        // When mouse enters the card
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        });
        
        // When mouse leaves the card
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
        });
    });
    
    // 5. CONSOLE MESSAGE
    // This appears in browser's Developer Tools console
    console.log('B.Pharm Digital Notes website loaded successfully!');
    console.log('All files (HTML, CSS, JavaScript) are working properly.');
    
});
