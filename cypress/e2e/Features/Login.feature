Feature: Login

    Login as a user
    Scenario: Login with valid credentials
        Given I am on the login page
        When I enter valid credentials
        Then I should be redirected to the dashboard page

    Scenario Outline: login with invalid credentials
        Given I am on the login page
        When I enter "<email>" in the email field
        And I enter "<password>" in the password field
        And I click on the submit button
        Then I should see the message "<message>"
        Examples:
            | email                  | password | message                                   |
            | eslemtouhemi@gmail.com | 111      | Veuillez saisir un mot de passe valide    |
            | eslemtouhemi@gmail.    | 0000     | Veuillez saisir une adresse e-mail valide |
            | eslemtouhemi@gmail.com |          |              |
            |                        | 0000     | Veuillez saisir l'adresse e-mail          |
            |                        |          | Veuillez saisir l'adresse e-mail          |
            |                        |          | Veuillez saisir un mot de passe           |