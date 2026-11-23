@forgottenPassword
Feature: Forgotten password
  As a registered vessel owner, skipper, or agent
  I want to reset my password if I have forgotten it
  So that I can regain access to my account

  Background:
    Given I have opened the app
    And I tap the forgotten password link

  @AC1
  Scenario: Display Reset your password screen
    Then I should be on the reset your password page
    And I should see the reset your password controls

  @AC2
  Scenario: Validate email address
    When I enter the reset email "not-an-email"
    And I tap the send reset code button
    Then I should see a validation error on the reset your password page
    And I should be on the reset your password page

  @AC3
  Scenario: Send reset code
    When I request a reset code for "test@example.com"
    Then I should be on the enter your reset code page

  @AC3
  Scenario: Reset code request does not disclose whether an account exists
    When I request a reset code for "invalid.user@example.com"
    Then I should be on the enter your reset code page
    And I should not see a validation error on the reset your password page

  @AC4 @skip
  Scenario: Retrieve reset code from email
    When I request a reset code for the test account
    Then the password reset email should contain a reset code
    And I should be on the enter your reset code page

  @AC5
  Scenario: Display Enter your reset code screen
    When I request a reset code for "test@example.com"
    Then I should see the enter your reset code controls

  @AC6
  Scenario: Validate mandatory reset code
    When I request a reset code for "test@example.com"
    And I tap the reset code continue button
    Then I should see a validation error on the enter your reset code page
    And I should be on the enter your reset code page

  @AC7
  Scenario: Invalid reset code
    When I request a reset code for "test@example.com"
    And I enter the reset code "123456"
    And I tap the reset code continue button
    Then I should see the incorrect reset code error
    And I should be on the enter your reset code page
    When I enter the reset code "654321"
    And I tap the reset code continue button
    Then I should see the incorrect reset code error

  @AC8 @skip
  Scenario: Expired reset code
    When I request a reset code for the test account
    And I enter an expired reset code
    And I tap the reset code continue button
    Then I should see the expired reset code error
    And I should be on the enter your reset code page
    And I should see the enter your reset code controls

  @AC9
  Scenario: Request a new reset code
    When I request a reset code for "test@example.com"
    And I tap the send a new code button
    Then I should be on the reset your password page
    And the reset email field should be blank
    When I request a reset code for "test@example.com"
    Then I should be on the enter your reset code page

  @AC10 @skip
  Scenario: Successfully validate reset code
    When I request a reset code for the test account
    And I enter the reset code from the password reset email
    And I tap the reset code continue button
    Then I should be on the create a new password page

  @AC11 @skip
  Scenario: Display Create a new password screen
    Given I have validated a reset code for the test account
    Then I should be on the create a new password page
    And I should see the create a new password controls

  @AC12 @skip
  Scenario: Show and hide password
    Given I have validated a reset code for the test account
    When I enter the new password "Password123!" and confirm it
    Then both new password fields should be masked
    When I tap show on the new password field
    Then the new password field should be visible
    And the confirm new password field should be masked
    When I tap hide on the new password field
    Then the new password field should be masked
    When I tap show on the confirm new password field
    Then the confirm new password field should be visible
    And the new password field should be masked
    When I tap hide on the confirm new password field
    Then the confirm new password field should be masked

  @AC13 @skip
  Scenario: Validate new password requirements
    Given I have validated a reset code for the test account
    When I enter the new password "Short1!" and confirm it
    And I tap the save new password button
    Then I should see the new password requirements error
    And I should be on the create a new password page

  @AC14 @skip
  Scenario: Confirm passwords match
    Given I have validated a reset code for the test account
    When I enter the new password "Password123!" and confirmation "Password456!"
    And I tap the save new password button
    Then I should see the passwords do not match error
    And I should be on the create a new password page

  @AC15 @skip
  Scenario: Mandatory password fields
    Given I have validated a reset code for the test account
    When I tap the save new password button
    Then I should see the new password required error
    And I should see the confirm new password required error
    And I should be on the create a new password page

  @AC16 @skip
  Scenario: Save new password
    Given I have validated a reset code for the test account
    When I enter a valid new password and confirm it
    And I tap the save new password button
    Then I should be on the password reset confirmation page

  @AC17 @skip
  Scenario: Display successful password reset confirmation
    Given I have reset the password for the test account
    Then I should see the password reset confirmation controls

  @AC18 @skip
  Scenario: Return to Offline Sign in
    Given the device is offline
    When I tap the back button
    Then I should be on the offline sign-in page

  @AC19 @skip
  Scenario: Service or network failure
    Given the device is offline
    When I request a reset code for "test@example.com"
    Then I should see the password reset service error
    And I should be on the reset your password page
    And I should be able to retry the reset code request
