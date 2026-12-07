@signIn
Feature: Sign in
  As a registered vessel owner, skipper, or agent,
  I want to sign in to the application using my email address and password,
  So that I can securely access my account and use the application's features.

  Background:
    Given I have opened the app

  @AC1
  Scenario: Display Sign In screen
    Then I should be on the sign-in page
    And I should see the sign-in controls

  @AC2
  Scenario: Email address entry
    When I enter the email "test@example.com" and password "Password123!"
    Then the entered email and password should be retained

  @AC2
  Scenario: Leading and trailing spaces in the email address are removed
    When I sign in with the valid email surrounded by spaces
    Then I should be on the home page

  @AC2
  Scenario: Email address is not case-sensitive
    When I sign in with the valid email in upper case
    Then I should be on the home page

  @AC3
  Scenario: Password entry is masked
    When I enter the email "test@example.com" and password "Password123!"
    Then the password should be masked

  @AC4
  Scenario: Successful sign in
    When I sign in with valid credentials
    Then I should be on the home page

  @AC5
  Scenario: Invalid credentials
    When I enter the email "invalid.user@example.com" and password "WrongPassword1!"
    And I tap the sign in button
    Then I should see the sign-in error message
    And I should be on the sign-in page

  @AC6
  Scenario: Forgotten password link
    When I tap the forgotten password link
    Then I should be on the forgot password page

  @AC7
  Scenario: Expand Create Account information
    When I tap the create an account link
    Then I should see the create an account guidance
    And the create an account icon should be expanded

  @AC8
  Scenario: Collapse Create Account information
    When I tap the create an account link
    And I tap the create an account link again
    Then I should not see the create an account guidance
    And the create an account icon should be collapsed

  @AC9
  Scenario: Display informational message only
    When I tap the create an account link
    Then I should see the create an account guidance
    And I should be on the sign-in page
    And I should see the sign-in controls

  @EC1
  Scenario: User rapidly taps Sign In multiple times
    When I enter valid credentials
    And I tap the sign in button 3 times
    Then I should be on the home page

  @EC2
  Scenario Outline: User expands and collapses Create Account quickly
    When I tap the create an account link <taps> times
    Then I should <visibility> the create an account guidance
    And the create an account icon should be <state>

    Examples:
      | taps | visibility | state     |
      | 4    | not see    | collapsed |
      | 5    | see        | expanded  |

  @EC3 @rotation
  Scenario: Device rotation
    When I enter the email "test@example.com" and password "Password123!"
    And I tap the create an account link
    And I rotate the device to landscape
    Then the entered email and password should be retained
    And I should see the create an account guidance
    And the create an account icon should be expanded
    And I should see the sign-in controls

  @ES1
  Scenario: Empty email address
    When I enter the password "Password123!"
    And I tap the sign in button
    Then I should see the email validation error
    And I should not see the password validation error

  @ES2
  Scenario: Empty password
    When I enter the email "test@example.com"
    And I tap the sign in button
    Then I should see the password validation error
    And I should not see the email validation error

  @ES3
  Scenario: Empty fields
    When I tap the sign in button
    Then I should see the email validation error
    And I should see the password validation error
    And I should not see the sign-in error message
    And I should be on the sign-in page

  @ES4
  Scenario: Invalid email format
    When I enter the email "not-an-email" and password "Password123!"
    And I tap the sign in button
    Then I should see the email validation error
    And I should be on the sign-in page
