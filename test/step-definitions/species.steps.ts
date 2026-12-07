import { Given, Then, When } from '@wdio/cucumber-framework';
import iosFlowNavigator from '../helpers/iosFlowNavigator.ts';
import RecordSpeciesWeightsPage from '../page-objects/species/recordSpeciesWeightsPage.ts';

const weightFieldGetters: Record<string, (species: string) => ReturnType<typeof $>> = {
    'weight above minimum size': (species) => RecordSpeciesWeightsPage.weightAboveField(species),
    'weight below minimum size': (species) => RecordSpeciesWeightsPage.weightBelowField(species),
    'legally discarded weight': (species) => RecordSpeciesWeightsPage.weightDiscardedField(species),
};

function getWeightField(fieldName: string, species: string) {
    const getter = weightFieldGetters[fieldName];
    if (!getter) {
        throw new Error(
            `Unknown weight field "${fieldName}". Expected one of: ${Object.keys(weightFieldGetters).join(', ')}`,
        );
    }
    return getter(species);
}

async function assertWeightFieldValue(fieldName: string, species: string, weight: string) {
    await expect(getWeightField(fieldName, species)).toHaveAttribute('value', weight);
}

Given('I have added the species {string}', async (species: string) => {
    await iosFlowNavigator.addSpecies(species);
});

When('I add the species {string}', async (species: string) => {
    await iosFlowNavigator.addSpecies(species);
});

Given(
    'I have recorded a weight of {string} for {string}',
    async (weight: string, species: string) => {
        await iosFlowNavigator.enterSpeciesWeights(species, weight);
    },
);

Then('I should see the weights description and the species {string}', async (species: string) => {
    await expect(RecordSpeciesWeightsPage.description).toBeDisplayed();
    await expect(RecordSpeciesWeightsPage.speciesOption(species)).toBeDisplayed();
});

When('I tap the species {string}', async (species: string) => {
    await RecordSpeciesWeightsPage.tapSpecies(species);
});

When('I enter a weight of {string} for {string}', async (weight: string, species: string) => {
    await RecordSpeciesWeightsPage.enterWeight(species, weight);
});

When('I choose to add weight below minimum size for {string}', async (species: string) => {
    await RecordSpeciesWeightsPage.openWeightBelowMin(species);
});

When(
    'I enter a weight below minimum size of {string} for {string}',
    async (weight: string, species: string) => {
        await RecordSpeciesWeightsPage.enterWeightBelowMin(species, weight);
    },
);

When('I choose to add legally discarded weight for {string}', async (species: string) => {
    await RecordSpeciesWeightsPage.openWeightDiscarded(species);
});

When(
    'I enter a legally discarded weight of {string} for {string}',
    async (weight: string, species: string) => {
        await RecordSpeciesWeightsPage.enterWeightDiscarded(species, weight);
    },
);

Then(
    'the {string} field for {string} should be displayed',
    async (fieldName: string, species: string) => {
        const field = getWeightField(fieldName, species);
        await RecordSpeciesWeightsPage.scrollToElement(field);
        await expect(field).toBeDisplayed();
    },
);

Then(
    'the {string} field for {string} should not be displayed',
    async (fieldName: string, species: string) => {
        await expect(getWeightField(fieldName, species)).not.toBeDisplayed();
    },
);

Then(
    'the weight above minimum size for {string} should be {string}',
    async (species: string, weight: string) => {
        await assertWeightFieldValue('weight above minimum size', species, weight);
    },
);

Then(
    'the weight below minimum size for {string} should be {string}',
    async (species: string, weight: string) => {
        await assertWeightFieldValue('weight below minimum size', species, weight);
    },
);

Then(
    'the legally discarded weight for {string} should be {string}',
    async (species: string, weight: string) => {
        await assertWeightFieldValue('legally discarded weight', species, weight);
    },
);

When('I choose to add another species', async () => {
    await RecordSpeciesWeightsPage.addSpecies();
});

When('I choose to remove the species', async () => {
    await RecordSpeciesWeightsPage.removeSpecies();
});

Then('I should see the remove species page', async () => {
    const removeHeading = RecordSpeciesWeightsPage.removeSpeciesHeading;
    await removeHeading.waitForDisplayed({ timeout: 10000 });
    await expect(removeHeading).toBeDisplayed();
});

Then('I should see the {string} weight error', async (error: string) => {
    const errorElement = RecordSpeciesWeightsPage.weightValidationMessage(error);
    await RecordSpeciesWeightsPage.scrollToElementIfExisting(errorElement);
    await expect(errorElement).toBeDisplayed();
});
