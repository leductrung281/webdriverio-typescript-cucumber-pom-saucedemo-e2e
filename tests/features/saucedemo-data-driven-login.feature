Feature: SauceDemo Data-driven Login Testing
  As a user
  I want to test login functionality with multiple datasets
  So that I can ensure comprehensive coverage of login scenarios

  Background:
    Given I am on the SauceDemo login page

  @data-driven @smoke
  Scenario Outline: Data-driven login testing with JSON data
    When I login with username "<username>" and password "<password>"
    Then I should see "<expectedResult>" result
    And I should see error message "<expectedErrorMessage>" if applicable
    And I should remain on login page if error occurs

    Examples:
      | username                | password     | expectedResult | expectedErrorMessage                                                                 |
      | standard_user           | secret_sauce | success        |                                                                                      |
      | performance_glitch_user | secret_sauce | success        |                                                                                      |
      | invalid_user            | wrong_pass   | error          | Epic sadface: Username and password do not match any user in this service |
      | standard_user           | wrong_pass   | error          | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user         | secret_sauce | error          | Epic sadface: Sorry, this user has been locked out.                                |
      |                         | secret_sauce | error          | Epic sadface: Username is required                                                |
      | standard_user           |              | error          | Epic sadface: Password is required                                                |
      |                         |              | error          | Epic sadface: Username is required                                                |

  @data-driven @negative
  Scenario Outline: Data-driven login testing with empty fields
    When I login with username "<username>" and password "<password>"
    Then I should see an error message "<expectedErrorMessage>"
    And I should remain on the login page

    Examples:
      | username       | password     | expectedErrorMessage           |
      |                | secret_sauce | Epic sadface: Username is required |
      | standard_user  |              | Epic sadface: Password is required |
      |                |              | Epic sadface: Username is required |

  @data-driven @csv
  Scenario Outline: Data-driven login testing with CSV data
    When I login with username "<username>" and password "<password>"
    Then I should see "<expectedResult>" result
    And I should see error message "<expectedErrorMessage>" if applicable

    Examples:
      | username                | password     | expectedResult | expectedErrorMessage                                                                 |
      | standard_user           | secret_sauce | success        |                                                                                      |
      | performance_glitch_user | secret_sauce | success        |                                                                                      |
      | invalid_user            | wrong_password | error        | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user         | secret_sauce | error          | Epic sadface: Sorry, this user has been locked out.                                 |

