import { type DataTable, Given, Then, When } from '@wdio/cucumber-framework';
import CheckYourAnswersPage from '../page-objects/submission/checkYourAnswersPage.ts';
import LandingStoragePage from '../page-objects/species/landingStoragePage.ts';
import SubmissionSavedPage from '../page-objects/submission/submissionSavedPage.ts';
import SubmissionSuccessPage from '../page-objects/submission/submissionSuccessPage.ts';

type Answer = 'yes' | 'no';

const answerValues: Record<string, (value: string) => ReturnType<typeof $>> = {
    vessel: (value) => CheckYourAnswersPage.summaryValue(value),
    'departure date': (value) => CheckYourAnswersPage.summaryValue(value),
    'return date': (value) => CheckYourAnswersPage.summaryValue(value),
    'departure port': (value) => CheckYourAnswersPage.summaryValue(value),
    'return port': (value) => CheckYourAnswersPage.summaryValue(value),
    'statistical area': (value) => CheckYourAnswersPage.summaryValue(value),
    'gear name': (value) => CheckYourAnswersPage.summaryValue(value),
    'mesh size': (value) => CheckYourAnswersPage.summaryValue(value),
    'gear variable': (value) => CheckYourAnswersPage.summaryValue(value),
    'species name': (value) => CheckYourAnswersPage.summaryValue(value),
    'weight above': (value) => CheckYourAnswersPage.weightValue(value),
    'weight below': (value) => CheckYourAnswersPage.weightValue(value),
    'weight discarded': (value) => CheckYourAnswersPage.weightValue(value),
    'weight kept onboard': (value) => CheckYourAnswersPage.weightValue(value),
};

const changeButtons: Record<string, () => ReturnType<typeof $>> = {
    'departure date': () => CheckYourAnswersPage.changeDepartureDateButton,
    'return date': () => CheckYourAnswersPage.changeReturnDateButton,
    'departure port': () => CheckYourAnswersPage.changeDeparturePortButton,
    'return port': () => CheckYourAnswersPage.changeReturnPortButton,
    'statistical area': () => CheckYourAnswersPage.changeStatisticalAreaButton,
    'gear name': () => CheckYourAnswersPage.changeGearNameButton,
    'mesh size': () => CheckYourAnswersPage.changeMeshSizeButton,
    'species name': () => CheckYourAnswersPage.changeSpeciesNameButton,
    'weight above': () => CheckYourAnswersPage.changeWeightAboveButton,
    'weight below': () => CheckYourAnswersPage.changeWeightBelowButton,
    'weight discarded': () => CheckYourAnswersPage.changeWeightDiscardedButton,
    'species not landed': () => CheckYourAnswersPage.changeSpeciesNotLandedNameButton,
    'weight kept onboard': () => CheckYourAnswersPage.changeWeightKeptOnboardButton,
};

Given('I have answered {answer} to the landing storage question', async (answer: Answer) => {
    await LandingStoragePage.selectYesNo(answer);
    await LandingStoragePage.continueToNextStep();
});

When('I answer {answer} to the landing storage question', async (answer: Answer) => {
    await LandingStoragePage.selectYesNo(answer);
});

Then('I should see the trip, gear and species caught sections', async () => {
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.tripSection);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.gearSection);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.speciesCaughtSection);
});

// Rows are checked in order because the page is scrolled downwards to reach each answer.
Then('I should see the following answers:', async (answers: DataTable) => {
    for (const [answer = '', value = ''] of answers.raw()) {
        const element = answerValues[answer];
        if (!element) {
            throw new Error(
                `Unknown answer "${answer}". Expected one of: ${Object.keys(answerValues).join(', ')}`,
            );
        }
        await CheckYourAnswersPage.scrollToElement(element(value));
    }
});

Then('I should see the weight above, below and discarded labels', async () => {
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.weightAboveLabel);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.weightBelowLabel);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.weightDiscardedLabel);
});

Then('I should see the submission declaration and accept and submit button', async () => {
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.declarationNotice);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.declarationStatement);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.landedWeightAccuracyText);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.permittedToleranceText);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.inaccurateRecordingActionText);
    await CheckYourAnswersPage.scrollToElement(CheckYourAnswersPage.acceptAndSubmitButton);
});

When('I change the {string} answer', async (answer: string) => {
    const getButton = changeButtons[answer];
    if (!getButton) {
        throw new Error(
            `Unknown answer "${answer}". Expected one of: ${Object.keys(changeButtons).join(', ')}`,
        );
    }
    const button = getButton();
    await CheckYourAnswersPage.scrollToElement(button);
    await button.click();
});

When('I accept and submit the catch record', async () => {
    await CheckYourAnswersPage.acceptAndSubmit();
});

Then('I should see the submission success message', async () => {
    await expect(SubmissionSuccessPage.submissionMessage).toBeDisplayed();
});

Then('I should see the offline submission saved message', async () => {
    await expect(SubmissionSavedPage.savedMessage).toBeDisplayed();
});
