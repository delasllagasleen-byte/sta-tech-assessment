// Validating Delivery Method
Cypress.Commands.add('selectDeliveryMethod', (methodName) => {
  cy.log(`Selecting delivery method: ${methodName}`);

  // Wait until delivery options are visible
  cy.contains('Choose Click & Collect or delivery', { timeout: 10000 }).should('be.visible');

  // Click the correct delivery label
  cy.contains('label', methodName).should('be.visible').click({ force: true });

  // Verify it was selected
  cy.contains('label', methodName).find('input[type="radio"]').should('be.checked');
});

// Validating Subtotal
Cypress.Commands.add('validateCartSubtotal', () => {
  cy.get('[data-th="Price"] .cart-price .price')
    .invoke('text')
    .then(priceText => {
      const price = parseFloat(priceText.replace('$', '').trim()); 

      cy.get('.product-item-details').should('be.visible').and('contain.text', 'Google Nest Cam (Outdoor or Indoor, Battery) - 1 Pack')
      .get('.sku-text').invoke('text').then((text) => {
        cy.log('Item SKU:', text.trim())

          cy.get(`input[data-cart-item-id="${text.trim()}"]`)
           .invoke('val').then(qtyValue => {
            const qty = parseInt(qtyValue);

            cy.get('[data-th="Subtotal"] .cart-price .price')
            .invoke('text')
            .then(subtotalText => {
              const subtotal = parseFloat(subtotalText.replace('$', '').trim());
              const expectedSubtotal = price * qty;

              cy.log(`Validating subtotal: ${subtotal} == ${expectedSubtotal}`);
              expect(subtotal).to.eq(expectedSubtotal);
            });
           })       
        });
    });
});


// Validating Cart Totals & GST
Cypress.Commands.add('validateTotalAndGst', () => {
  cy.log('Validating Total Amount and GST from Total');

  // Get the displayed total amount
  cy.get('.total.sub .amount strong')
    .invoke('text')
    .then(totalText => {
      const total = parseFloat(totalText.replace('$', '').trim());
      cy.log(`Total Amount (Displayed): $${total}`);

      // Calculate expected GST (10% included in total)
      // Formula: GST = Total * (10 / 110)
      const expectedGst = parseFloat((total * (10 / 110)).toFixed(2));
      cy.log(`Expected GST (Calculated from Total): $${expectedGst}`);

      // Get the displayed GST value
      cy.get('.totals-tax .price')
        .invoke('text')
        .then(gstText => {
          const displayedGst = parseFloat(gstText.replace('$', '').trim());
          cy.log(`Displayed GST: $${displayedGst}`);

          // Assert that displayed GST matches calculated GST
          expect(displayedGst).to.be.closeTo(expectedGst, 0.1);

        });
    });
});