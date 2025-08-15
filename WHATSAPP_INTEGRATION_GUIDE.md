# WhatsApp Integration Guide - Ragam Electricals

## Overview
The website now has a fully functional WhatsApp integration that allows customers to inquire about products directly through WhatsApp Business. When customers click the "Buy Now" button, they get options to either view the full catalog or ask about a specific product.

## How It Works

### 1. Buy Now Button Functionality
- Each product has a "Buy Now" button with WhatsApp icon
- Clicking the button triggers the `buyNow()` function
- A popup appears with two options for the customer

### 2. Popup Options
When a customer clicks "Buy Now", they see a popup with:

#### Option 1: "View Full Catalog"
- Opens WhatsApp Business catalog directly
- URL format: `https://wa.me/c/919846297558`
- Allows browsing all available products

#### Option 2: "Ask About This Product"
- Opens WhatsApp chat with pre-filled message
- Message includes:
  - Product name
  - Request for pricing and availability
  - Request to see complete catalog
  - Professional formatting with emojis

### 3. Message Format Example
```
Hi! I'm interested in the following product:

📦 *Product:* LED Bulb 9W

💰 Please provide pricing and availability details.
📋 I would also like to see your complete catalog.

Thank you!
```

## Configuration

### WhatsApp Business Settings (in cart.js)
```javascript
const WHATSAPP_CONFIG = {
    businessNumber: "919846297558",     // Your WhatsApp Business number
    catalogEnabled: true,               // Enable catalog functionality
    showPopup: true,                   // Show selection popup
    catalogUrlFormat: 1                // URL format (1, 2, or 3)
};
```

### Catalog URL Formats Available:
1. `https://wa.me/c/YOURNUMBER` (most common, currently used)
2. `https://wa.me/catalog/YOURNUMBER` (alternative format)
3. `https://business.whatsapp.com/catalog/YOURNUMBER` (business web interface)

## Implementation Details

### HTML Structure
Each product card has a buy button:
```html
<button class="buy-now-btn" onclick="buyNow('Product Name', 0, productId)">
    <i class="fab fa-whatsapp"></i>
    Buy Now
</button>
```

### JavaScript Functions
- `buyNow(productName, price, productId)` - Main function triggered by button click
- `showCatalogRedirectPopup()` - Shows the selection popup
- `closeWhatsAppPopup()` - Closes the popup
- `contactWhatsApp()` - General WhatsApp contact function

### CSS Styling
- Popup overlay with smooth animations
- WhatsApp green color scheme (#25d366)
- Mobile responsive design
- Hover effects and transitions

## Files Modified/Created

### Modified Files:
1. **index.html** - Fixed syntax errors in buy button onclick attributes
2. **cart.js** - Contains all WhatsApp integration logic (already implemented)
3. **style.css** - Contains popup styling (already implemented)

### New Files:
1. **whatsapp-test.html** - Test page to verify functionality
2. **WHATSAPP_INTEGRATION_GUIDE.md** - This documentation

## Testing

### Test the Integration:
1. Open `whatsapp-test.html` in browser
2. Click any "Buy Now" button
3. Verify popup appears with two options
4. Test both "View Full Catalog" and "Ask About This Product" buttons
5. Confirm WhatsApp opens with correct number and message

### Expected Behavior:
- ✅ Popup appears on button click
- ✅ "View Full Catalog" opens WhatsApp Business catalog
- ✅ "Ask About This Product" opens WhatsApp with pre-filled message
- ✅ Message includes product details and catalog request
- ✅ Popup closes after selection
- ✅ Mobile responsive design works

## Customization Options

### To Change WhatsApp Number:
Update `businessNumber` in `WHATSAPP_CONFIG` in cart.js

### To Disable Popup (Direct Redirect):
Set `showPopup: false` in `WHATSAPP_CONFIG`

### To Change Message Format:
Modify the message generation in `buyNow()` function

### To Add Product Details:
Implement `productsDatabase` with product information for richer messages

## Browser Compatibility
- Works on all modern browsers
- Mobile responsive
- Requires JavaScript enabled
- WhatsApp Web/App must be available on device

## Contact Information
- **WhatsApp Business:** +91 9846297558
- **Email:** ragamelectricals@gmail.com
- **Location:** Kulamada, Parippally

---
*Last Updated: January 2025*
