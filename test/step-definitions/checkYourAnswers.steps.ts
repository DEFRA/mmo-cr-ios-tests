import { type DataTable, Given, Then, When } from '@wdio/cucumber-framework';
import CheckYourAnswersPage from '../page-objects/submission/checkYourAnswersPage.ts';
import LandingStoragePage from '../page-objects/submission/landingStoragePage.ts';
import SubmissionSuccessPage from '../page-objects/submission/submissionSuccessPage.ts';

type Answer = 'yes' | 'no';

const answerValues: Record<string, (value: string) => ReturnType<typeof $>> = {
    vessel: (value) => CheckYourAnswersPage.answerValue(value),
    'departure port': (value) => CheckYourAnswersPage.answerValue(value),
    'return port': (value) => CheckYourAnswersPage.answerValue(value),
    'statistical area': (value) => CheckYourAnswersPage.answerValue(value),
    'gear name': (value) => CheckYourAnswersPage.answerValue(value),
    'mesh size': (value) => CheckYourAnswersPage.answerValue(value),
    'gear variable': (value) => CheckYourAnswersPage.answerValue(value),
    'species name': (value) => CheckYourAnswersPage.answerValue(value),
    'weight above': (value) => CheckYourAnswersPage.weightValue(value),
};

const changeButtons: Record<string, () => ReturnType<typeof $>> = {
    vessel: () => CheckYourAnswersPage.changeTripVesselButton,
    'statistical area': () => CheckYourAnswersPage.changeStatisticalAreaButton,
    'gear name': () => CheckYourAnswersPage.changeGearNameButton,
    'species name': () => CheckYourAnswersPage.changeSpeciesNameButton,
};

Given('I have answered {answer} to the landing storage question', async (answer: Answer) => {
    await LandingStoragePage.selectLandingStorage(answer);
    await LandingStoragePage.continueToNextStep();
});

When('I answer {answer} to the landing storage question', async (answer: Answer) => {
    await LandingStoragePage.selectLandingStorage(answer);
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
    const button = changeButtons[answer];
    if (!button) {
        throw new Error(
            `Unknown answer "${answer}". Expected one of: ${Object.keys(changeButtons).join(', ')}`,
        );
    }
    await CheckYourAnswersPage.tapChangeButton(button(), answer);
});

When('I accept and submit the catch record', async () => {
    await CheckYourAnswersPage.acceptAndSubmit();
});

Then('I should see the submission success message', async () => {
    await expect(SubmissionSuccessPage.submissionMessage).toBeDisplayed();
});
