import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import loginElements from '../Page_objects/loginObjects'

beforeEach(() => {
    cy.intercept('POST', 'https://api.colispo.com/users/login').as('loginRequest')
})

Given(`I am on the login page`, () => {
    cy.log('Navigating to the login page...')
    cy.visit(loginElements.loginURL)
    //cy.wait(2000)
    cy.get(loginElements.titlecnx).should('contain', 'Connexion')
});

When(`I enter valid credentials`, () => {
    cy.log('Entering valid credentials...')
    cy.get(loginElements.email).type(loginElements.emailinput)
    cy.get(loginElements.password).type(loginElements.passwordinput)
    cy.get(loginElements.submit).click()
    cy.wait('@loginRequest').then((interception) => {
        expect(interception.response.statusCode).to.eq(200)
        expect(interception.request.body).to.have.property('email', loginElements.emailinput)
        expect(interception.request.body).to.have.property('password', loginElements.passwordinput)
    });
});

Then(`I should be redirected to the dashboard page`, () => {
    cy.log('Verifying redirection to the dashboard page...')
    cy.get(loginElements.moncompte).should('contain', 'Mon compte')
});

When('I enter {string} in the email field', (email) => {
    if (email) {
        cy.get(loginElements.email).type(email)
    } else {
        cy.get(loginElements.email).clear()
    }
}
);

And('I enter {string} in the password field', (password) => {
    if (password) {
        cy.get(loginElements.password).type(password)
    } else {
        cy.get(loginElements.password).clear()
    }
});

And('I click on the submit button', () => {
    cy.get(loginElements.submit).click()
});

Then('I should see the message {string}', (message) => {
    cy.get(loginElements.alert).should('be.visible').and('contain', message)
})
