Feature: SauceDemo Login Functionality
  As a user
  I want to login to SauceDemo application
  So that I can access the product catalog

  Background:
    Given I am on the SauceDemo login page

  @smoke @login
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
    And I should see the page title "Swag Labs"
    And I should see products displayed

  @negative @login
  Scenario: Failed login with invalid credentials
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see an error message
    And I should remain on the login page

  @negative @login
  Scenario: Failed login with locked out user
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."
    And I should remain on the login page

  @smoke @logout
  Scenario: Successful logout
    Given I am logged in as "standard_user"
    When I click on the menu button
    And I click on logout
    Then I should be redirected to the login page
    And I should see the login form
