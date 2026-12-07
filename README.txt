CRUMBELLA WEBSITE

Open index.html in a browser to preview the website. Keep the folders and files in their current relative locations.

Folder structure:
- index.html: website structure only; links to the external CSS and JavaScript files
- css/style.css: all website styling
- js/script.js: website interactions and order form logic
- images/: product photos and mascot/poster images
- logo.webp and poster.webp: supplied brand images

ORDER FORM NOTE:
The order form is configured to send order data to an automation webhook. In js/script.js, set ORDER_WEBHOOK to your actual webhook URL before expecting orders to be delivered. It will not send orders until that endpoint is connected.

WhatsApp field: +92 is fixed; customers enter the remaining 10 digits beginning with 3.
Email field: customers enter their Gmail username; @gmail.com is appended by the form.
Customization details are optional; all other order details are required.
