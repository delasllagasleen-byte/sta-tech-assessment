describe('Harvey Norman - Add to Cart Validation', () => {
  const productUrl = 'https://www.harveynorman.com.au/google-nest-cam-outdoor-or-indoor-battery-1-pack.html';
  const shoppingCartUrl = 'https://www.harveynorman.com.au/checkout/cart/';

  // Verification of cart and cart totals with single quantity added
  it('Adds single product to cart and verifies cart content', () => {
    // Visit the product page
    cy.visit(productUrl);

    cy.wait(2000);

    // Wait for product details to load
    cy.get('h1.title').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack');

    // Click "Add to Cart"
    cy.get('[data-testid="add-to-cart"]').click();

    cy.wait(1000);

    // Verify that the "Added to Cart" confirmation notification appears after adding the item.
    cy.get('[data-testid="notification"]').should('be.visible');

    // Visit Shopping Cart Page
    cy.visit(shoppingCartUrl);

    // Wait for Shopping Cart Page to load
    cy.get('h1.page-title').should('be.visible').and('contain.text', 'Shopping Cart');

    // Check that product is in the Shopping cart
    cy.get('.product-item-name a').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack');

    // Verify Subtotal in the Cart from the reusable command in the command.js
    cy.validateCartSubtotal();
    
    // Select a delivery method from from the reusable command in the command.js
    cy.selectDeliveryMethod('Standard delivery Australia wide');

    // Verify Cart Totals from the reusable command in the command.js
    cy.validateCartTotals();

  });


  // Verification of cart and cart totals with multiple quantity added
  it('Adds multiple products to cart and verifies cart content', () => {
    // Visit the product page
    cy.visit(productUrl);

    cy.wait(2000);

    // Wait for product details to load
    cy.get('h1.title').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack');

    // Click "Add to Cart"
    cy.get('[data-testid="add-to-cart"]').click();

    cy.wait(1000);

    // Verify that the "Added to Cart" confirmation notification appears after adding the item.
    cy.get('[data-testid="notification"]').should('be.visible');

    // Visit Shopping Cart Page
    cy.visit(shoppingCartUrl);

    // Wait for Shopping Cart Page to load
    cy.get('h1.page-title').should('be.visible').and('contain.text', 'Shopping Cart');

    // Check that product is in the Shopping cart
    cy.get('.product-item-name a').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack');

    // Add another quantity
    cy.get('button.increaseQty').click();

    cy.wait(5000);

    // Check if the quantity is correct
    cy.get('.product-item-details').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack')
      .get('.sku-text').invoke('text').then((text) => {
        cy.log('Item SKU:', text.trim())

          cy.get(`input[data-cart-item-id="${text.trim()}"]`)
           .invoke('val').then(qtyValue => {
            const qty = parseInt(qtyValue);
           
            expect(qty).to.eq(2); 
           })
      })

    // Verify Subtotal in the Cart from the reusable command in the command.js
    cy.validateCartSubtotal();
    
    // Select a delivery method from from the reusable command in the command.js
    cy.selectDeliveryMethod('Standard delivery Australia wide');

    // Verify Cart Totals from the reusable command in the command.js
    cy.validateCartTotals();
  

  });
});




