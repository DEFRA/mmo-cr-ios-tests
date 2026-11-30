@recordSpeciesWeights
Feature: Record species weights
  As a vessel owner or vessel operator
  I want to enter the catch weight details for each fish species and category
  So that I can comply with Defra and MMO catch reporting requirements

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

  Scenario: Record species weights controls are displayed
    Then I should see the weights description and the species "European lobster (LBE)"
    And I should see the save and continue button on the record species weights page

  Scenario: Continuing without selecting a species shows a validation error
    When I save and continue on the record species weights page
    Then I should see a validation error on the record species weights page
    And I should be on the record species weights page

  Scenario: Ticking a species shows the weight above minimum size field and allows entering weight (AC1)
    When I tap the species "European lobster (LBE)"
    Then the "weight above minimum size" field for "European lobster (LBE)" should be displayed
    When I enter a weight of "500" for "European lobster (LBE)"
    Then the weight above minimum size for "European lobster (LBE)" should be "500"

  Scenario: Unticking a selected species hides the weight above minimum size field
    When I tap the species "European lobster (LBE)"
    Then the "weight above minimum size" field for "European lobster (LBE)" should be displayed
    When I tap the species "European lobster (LBE)"
    Then the "weight above minimum size" field for "European lobster (LBE)" should not be displayed

  Scenario: Recording a weight continues to landing storage
    When I enter a weight of "500" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should be on the landing storage page

  Scenario: A weight below minimum size can be recorded (AC2)
    When I tap the species "European lobster (LBE)"
    And I choose to add weight below minimum size for "European lobster (LBE)"
    Then the "weight below minimum size" field for "European lobster (LBE)" should be displayed
    When I enter a weight below minimum size of "10" for "European lobster (LBE)"
    Then the weight below minimum size for "European lobster (LBE)" should be "10"

  Scenario: A legally discarded weight can be recorded (AC2)
    When I tap the species "European lobster (LBE)"
    And I choose to add legally discarded weight for "European lobster (LBE)"
    Then the "legally discarded weight" field for "European lobster (LBE)" should be displayed
    When I enter a legally discarded weight of "20" for "European lobster (LBE)"
    Then the legally discarded weight for "European lobster (LBE)" should be "20"

  Scenario: Recording all three catch weight categories continues to landing storage
    When I enter a weight of "500" for "European lobster (LBE)"
    And I enter a weight below minimum size of "10" for "European lobster (LBE)"
    And I enter a legally discarded weight of "20" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should be on the landing storage page

  Scenario: Previously entered weights can be edited across all three fields (AC3)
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

  Scenario: Adding another species returns to add species (AC4)
    When I enter a weight of "500" for "European lobster (LBE)"
    And I choose to add another species
    Then I should be on the add species page

  Scenario: Weights can be recorded independently for multiple species
    When I enter a weight of "500" for "European lobster (LBE)"
    And I choose to add another species
    Then I should be on the add species page
    When I add the species "Atlantic salmon (SAL)"
    Then I should be on the record species weights page
    When I enter a weight of "250" for "Atlantic salmon (SAL)"
    Then the weight above minimum size for "European lobster (LBE)" should be "500"
    And the weight above minimum size for "Atlantic salmon (SAL)" should be "250"
    When I save and continue on the record species weights page
    Then I should be on the landing storage page

  Scenario: Removing a species opens the remove species page (AC5)
    When I choose to remove the species
    Then I should see the remove species page

  Scenario: A blank weight above minimum size shows an error (AC6)
    When I tap the species "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "blank weight" weight error
    And I should be on the record species weights page

  Scenario Outline: A discarded weight same as or higher than the retained weight shows an error (AC7)
    When I enter a weight of "<retained>" for "European lobster (LBE)"
    And I enter a legally discarded weight of "<discarded>" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "discarded higher than retained" weight error
    And I should be on the record species weights page

    Examples:
      | retained | discarded |
      | 10       | 10        |
      | 5        | 10        |

  Scenario Outline: An invalid weight of "<weight>" shows an error (<rule>)
    When I enter a weight of "<weight>" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "<error>" weight error
    And I should be on the record species weights page

    Examples:
      | rule | weight | error          |
      | AC8  | 10.55  | decimal places |
      | AC9  | 0      | more than 0kg  |
      | AC10 | 10001  | over 10,000kg  |
      | AC11 | -5     | more than 0kg  |
      | AC11 | abc    | not a number   |

  Scenario Outline: Entering an out-of-range weight of "<weight>" in all three fields shows an error (<rule>)
    When I enter a weight of "<weight>" for "European lobster (LBE)"
    And I enter a weight below minimum size of "<weight>" for "European lobster (LBE)"
    And I enter a legally discarded weight of "<weight>" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "<error>" weight error
    And I should be on the record species weights page

    Examples:
      | rule        | weight | error         |
      | Scenario 9  | 0      | more than 0kg |
      | Scenario 10 | 10001  | over 10,000kg |

  Scenario Outline: An invalid weight below minimum size of "<weight>" shows an error
    When I enter a weight of "100" for "European lobster (LBE)"
    And I enter a weight below minimum size of "<weight>" for "European lobster (LBE)"
    And I save and continue on the record species weights page
    Then I should see the "<error>" weight error
    And I should be on the record species weights page

    Examples:
      | weight | error          |
      | 10.55  | decimal places |
      | 0      | more than 0kg  |
      | 10001  | over 10,000kg  |
      | -8     | more than 0kg  |
      | A1     | not a number   |
