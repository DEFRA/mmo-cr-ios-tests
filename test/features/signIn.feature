@signIn
Feature: Sign in
  As a registered vessel owner, skipper, or agent,
  I want to sign in to the application using my email address and password,
  So that I can securely access my account and use the application's features.

  Background:
    Given I have opened the app

  Scenario: Display Sign In controls and mask entered credentials
    Then I should be on the sign-in page
    And I should see the sign-in controls
    When I enter the email "test@example.com" and password "Password123!"
    Then the entered email and password should be retained
    And the password should be masked

  Scenario: Email address is trimmed and case-insensitive
    When I sign in with the valid email in upper case surrounded by spaces
    Then I should be on the home page

  Scenario: Successful sign in
    When I sign in with valid credentials
    Then I should be on the home page

  Scenario: Invalid credentials
    When I enter the email "invalid.user@example.com" and password "WrongPassword1!"
    And I tap the sign in button
    Then I should see the sign-in error message
    And I should be on the sign-in page

  Scenario: Forgotten password link
    When I tap the forgotten password link
    Then I should be on the forgot password page

  Scenario: Expand, collapse, and rapidly toggle Create Account guidance
    When I tap the create an account link
    Then I should see the create an account guidance
    And the create an account icon should be expanded
    And I should be on the sign-in page
    And I should see the sign-in controls
    When I tap the create an account link 1 time
    Then I should not see the create an account guidance
    And the create an account icon should be collapsed
    When I tap the create an account link 4 times
    Then I should not see the create an account guidance
    And the create an account icon should be collapsed
    When I tap the create an account link 5 times
    Then I should see the create an account guidance
    And the create an account icon should be expanded

  Scenario: User rapidly taps Sign In multiple times
    When I enter valid credentials
    And I tap the sign in button 3 times
    Then I should be on the home page

  @rotation
  Scenario: Device rotation
    When I enter the email "test@example.com" and password "Password123!"
    And I tap the create an account link
    And I rotate the device to landscape
    Then the entered email and password should be retained
    And I should see the create an account guidance
    And the create an account icon should be expanded
    And I should see the sign-in controls

  Scenario: Empty and invalid email validation errors
    When I tap the sign in button
    Then I should see the email validation error
    And I should see the password validation error
    And I should not see the sign-in error message
    And I should be on the sign-in page
    When I enter the password "Password123!"
    And I tap the sign in button
    Then I should see the email validation error
    And I should not see the password validation error
    When I enter the email "not-an-email"
    And I tap the sign in button
    Then I should see the email validation error
    And I should not see the password validation error
    And I should be on the sign-in page

  Scenario: Empty password
    When I enter the email "test@example.com"
    And I tap the sign in button
    Then I should see the password validation error
    And I should not see the email validation error
