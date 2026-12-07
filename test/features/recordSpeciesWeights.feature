@recordSpeciesWeights
Feature: Record species weights
  As a vessel owner or vessel operator
  I want to enter the catch weight details for each fish species and category (above minimum size retained, below minimum size retained, and legally discarded)
  So that I can comply with Defra and MMO catch reporting requirements, support sustainable fisheries management, maintain catch traceability, and ensure quota monitoring and legal compliance.

  Background:
    Given I am signed in
    And I have started a catch record for vessel ACHILLES with a trip ending today
    And I have added "Peel" as both the departure and return port
    And I have added the gear "Gillnets (drift)" with a mesh size of "12"
    And I have recorded the following details for gear "gnd":
      | netLengthHauled | 2 |
      | netLengthLeft   | 1 |
    And I have selected the catch area "37E52"
    And I have added the species "European lobster (LBE)"
    And I am on the record species weights page

  Scenario: Screen controls, selection validation, and toggling species weight fields
    Then I should see the weights description and the species "European lobster (LBE)"
    And I should see the save and continue button on the record species weights page
    When I save and continue on the record species weights page
    Then I should see a validation error on the record species weights page
    And I should be on the record species weights page
    When I tap the species "European lobster (LBE)"
    Then the "weight above minimum size" field for "European lobster (LBE)" should be displayed
    When I tap the species "European lobster (LBE)"
    Then the "weight above minimum size" field for "European lobster (LBE)" should not be displayed

  Scenario: Opened optional weight fields can be left blank and saved
    When I enter a weight of "500" for "European lobster (LBE)"
    And I choose to add weight below minimum size for "European lobster (LBE)"
    And I choose to add legally discarded weight for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should be on the landing storage page

  Scenario: All three weight categories can be shown, edited, and saved
    When I tap the species "European lobster (LBE)"
    And I choose to add weight below minimum size for "European lobster (LBE)"
    Then the "weight below minimum size" field for "European lobster (LBE)" should be displayed
    When I choose to add legally discarded weight for "European lobster (LBE)"
    Then the "legally discarded weight" field for "European lobster (LBE)" should be displayed
    When I enter a weight of "100" for "European lobster (LBE)"
    And I enter a weight below minimum size of "10" for "European lobster (LBE)"
    And I enter a legally discarded weight of "20" for "European lobster (LBE)"
    Then the weight above minimum size for "European lobster (LBE)" should be "100"
    And the weight below minimum size for "European lobster (LBE)" should be "10"
    And the legally discarded weight for "European lobster (LBE)" should be "20"
    When I enter a weight of "200" for "European lobster (LBE)"
    And I enter a weight below minimum size of "15" for "European lobster (LBE)"
    And I enter a legally discarded weight of "25" for "European lobster (LBE)"
    Then the weight above minimum size for "European lobster (LBE)" should be "200"
    And the weight below minimum size for "European lobster (LBE)" should be "15"
    And the legally discarded weight for "European lobster (LBE)" should be "25"
    When I save and continue on the record species weights page
    Then I should be on the landing storage page

  Scenario: Multiple species can be added with maximum weight limit and one decimal place
    When I choose to add another species
    Then I should be on the add species page
    When I add the species "Atlantic salmon (SAL)"
    Then I should be on the record species weights page
    When I enter a weight of "10000" for "European lobster (LBE)"
    And I enter a legally discarded weight of "9999" for "European lobster (LBE)"
    And I enter a weight of "10.5" for "Atlantic salmon (SAL)"
    Then the weight above minimum size for "European lobster (LBE)" should be "10000"
    And the weight above minimum size for "Atlantic salmon (SAL)" should be "10.5"
    When I save and continue on the record species weights page
    Then I should be on the landing storage page

  # Skipped: Remove species trigger is not rendered on RecordSpeciesWeightsView in this iOS app build.
  @skip
  Scenario: Removing a species opens the remove species page
    When I choose to remove the species
    Then I should see the remove species page

  # Note: iOS decimalPad strips '-' and letters ('-5', '-8', 'abc', 'A1') during software-keyboard input.
  Scenario: Blank, invalid above-minimum weights, and discarded comparison errors
    When I tap the species "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "blank weight" error for weight above minimum size of "European lobster (LBE)"
    And I should be on the record species weights page
    When I enter a weight of "10.55" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "decimal places" error for weight above minimum size of "European lobster (LBE)"
    When I enter a weight of "0" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "more than 0kg" error for weight above minimum size of "European lobster (LBE)"
    When I enter a weight of "10001" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "over 10,000kg" error for weight above minimum size of "European lobster (LBE)"
    When I enter a weight of "10" for "European lobster (LBE)"
    And I enter a legally discarded weight of "10" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "discarded higher than retained" error for legally discarded weight of "European lobster (LBE)"
    When I enter a weight of "5" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "discarded higher than retained" error for legally discarded weight of "European lobster (LBE)"
    And I should be on the record species weights page

  Scenario: Out-of-range weights in all three fields show an error
    When I enter a weight of "0" for "European lobster (LBE)"
    And I enter a weight below minimum size of "0" for "European lobster (LBE)"
    And I enter a legally discarded weight of "0" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "more than 0kg" error for weight above minimum size of "European lobster (LBE)"
    And I should see the "more than 0kg" error for weight below minimum size of "European lobster (LBE)"
    And I should see the "more than 0kg" error for legally discarded weight of "European lobster (LBE)"
    And I should be on the record species weights page
    When I enter a weight of "10001" for "European lobster (LBE)"
    And I enter a weight below minimum size of "10001" for "European lobster (LBE)"
    And I enter a legally discarded weight of "10001" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "over 10,000kg" error for weight above minimum size of "European lobster (LBE)"
    And I should see the "over 10,000kg" error for weight below minimum size of "European lobster (LBE)"
    And I should see the "over 10,000kg" error for legally discarded weight of "European lobster (LBE)"
    And I should be on the record species weights page

  Scenario: Invalid weights below minimum size show an error
    When I enter a weight of "100" for "European lobster (LBE)"
    And I enter a weight below minimum size of "10.55" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "decimal places" error for weight below minimum size of "European lobster (LBE)"
    When I enter a weight below minimum size of "0" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "more than 0kg" error for weight below minimum size of "European lobster (LBE)"
    When I enter a weight below minimum size of "10001" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "over 10,000kg" error for weight below minimum size of "European lobster (LBE)"
    And I should be on the record species weights page

  Scenario: Invalid legally discarded weights show an error
    When I enter a weight of "500" for "European lobster (LBE)"
    And I enter a legally discarded weight of "10.55" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "decimal places" error for legally discarded weight of "European lobster (LBE)"
    When I enter a legally discarded weight of "0" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "more than 0kg" error for legally discarded weight of "European lobster (LBE)"
    And I should be on the record species weights page
