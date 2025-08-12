@Google
Feature: Google Search

  Scenario: Search for Playwright
    Given I open Google
    When I search for "Playwright"
    Then I should see results for "Playwright"
