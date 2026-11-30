import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

const weightErrorFragments: Record<string, readonly string[]> = {
    'blank weight': ['Enter the weight above minimum size retained', 'Enter the Weight'],
    'discarded higher than retained': ['must be higher'],
    'decimal places': ['decimal', 'whole number'],
    'more than 0kg': ['more than 0kg', 'more the 0KG'],
    'over 10,000kg': ['10,000'],
    'not a number': ['must be a number', 'whole number'],
};

type WeightFieldKind = 'weightAbove' | 'weightBelow' | 'weightDiscarded';

export class RecordSpeciesWeightsPage extends BaseCatchRecordPage {
    protected override pageId = 'recordSpeciesWeights';

    get description() {
        return $(
            '~Select all the species you caught, with or without catch limits. Then enter estimated live weights. Landed weights can be converted to live weights by multiplying them by a conversion factor.',
        );
    }

    speciesOption(speciesName: string) {
        return $(`~CatchRecord.recordSpeciesWeights.option.${speciesName.toLowerCase()}`);
    }

    errorSummaryItem(index: number) {
        return $(`~CatchRecord.recordSpeciesWeights.errorSummary.item.${String(index)}`);
    }

    private weightField(kind: WeightFieldKind, speciesName: string) {
        return this.textField(
            `CatchRecord.recordSpeciesWeights.${kind}.${speciesName.toLowerCase()}`,
        );
    }

    private weightFieldError(kind: WeightFieldKind, speciesName: string) {
        return $(
            `(//XCUIElementTypeStaticText[@name="CatchRecord.recordSpeciesWeights.${kind}.${speciesName.toLowerCase()}"])[2]`,
        );
    }

    weightAboveField(speciesName: string) {
        return this.weightField('weightAbove', speciesName);
    }

    weightAboveError(speciesName: string) {
        return this.weightFieldError('weightAbove', speciesName);
    }

    weightBelowError(speciesName: string) {
        return this.weightFieldError('weightBelow', speciesName);
    }

    weightDiscardedError(speciesName: string) {
        return this.weightFieldError('weightDiscarded', speciesName);
    }

    addWeightBelowButton(speciesName: string) {
        return $(`~CatchRecord.recordSpeciesWeights.addBelow.${speciesName.toLowerCase()}`);
    }

    weightBelowField(speciesName: string) {
        return this.weightField('weightBelow', speciesName);
    }

    removeWeightBelowButton(speciesName: string) {
        return $(`~CatchRecord.recordSpeciesWeights.removeBelow.${speciesName.toLowerCase()}`);
    }

    addWeightDiscardedButton(speciesName: string) {
        return $(`~CatchRecord.recordSpeciesWeights.addDiscarded.${speciesName.toLowerCase()}`);
    }

    weightDiscardedField(speciesName: string) {
        return this.weightField('weightDiscarded', speciesName);
    }

    removeWeightDiscardedButton(speciesName: string) {
        return $(`~CatchRecord.recordSpeciesWeights.removeDiscarded.${speciesName.toLowerCase()}`);
    }

    get validationError() {
        return $('~CatchRecord.recordSpeciesWeights.selectionError');
    }

    get addSpeciesButton() {
        return $('~CatchRecord.recordSpeciesWeights.addSpecies');
    }

    get removeSpeciesButton() {
        return $('~CatchRecord.recordSpeciesWeights.removeSpecies');
    }

    get removeSpeciesHeading() {
        return $(
            '//XCUIElementTypeStaticText[@name="CatchRecord.removeSpecies.heading" or contains(@name, "Remove")]',
        );
    }

    weightError(error: string) {
        const fragments = weightErrorFragments[error];
        if (!fragments) {
            throw new Error(
                `Unknown weight error "${error}". Expected one of: ${Object.keys(weightErrorFragments).join(', ')}`,
            );
        }
        const conditions = fragments
            .map((text) => `contains(@name, "${text}") or contains(@label, "${text}")`)
            .join(' or ');
        return $(`//XCUIElementTypeStaticText[${conditions}]`);
    }

    private async openOptionalWeightField(
        field: ReturnType<typeof $>,
        addButton: ReturnType<typeof $>,
    ) {
        if (!(await field.isExisting())) {
            await this.scrollAndClickIfExisting(addButton);
        }
    }

    private async enterFieldValue(field: ReturnType<typeof $>, value: string) {
        await this.scrollToElement(field, 10000);
        await field.setValue(value);
    }

    async tapSpecies(speciesName: string) {
        logStep(`[${this.constructor.name}] tapSpecies with species: ${speciesName}`);
        const option = this.speciesOption(speciesName);
        await this.scrollToElement(option, 10000);
        await option.click();
    }

    async enterWeight(speciesName: string, value: string) {
        logStep(
            `[${this.constructor.name}] enterWeight with species: ${speciesName} and weight: ${value}`,
        );
        const option = this.speciesOption(speciesName);
        await this.scrollToElement(option, 10000);
        if (!(await option.isSelected())) {
            await option.click();
        }

        await this.enterFieldValue(this.weightAboveField(speciesName), value);
    }

    async openWeightBelowMin(speciesName: string) {
        logStep(`[${this.constructor.name}] openWeightBelowMin with species: ${speciesName}`);
        await this.openOptionalWeightField(
            this.weightBelowField(speciesName),
            this.addWeightBelowButton(speciesName),
        );
    }

    async enterWeightBelowMin(speciesName: string, value: string) {
        logStep(
            `[${this.constructor.name}] enterWeightBelowMin with species: ${speciesName} and weight: ${value}`,
        );
        await this.openOptionalWeightField(
            this.weightBelowField(speciesName),
            this.addWeightBelowButton(speciesName),
        );
        await this.enterFieldValue(this.weightBelowField(speciesName), value);
    }

    async removeWeightBelowMin(speciesName: string) {
        logStep(`[${this.constructor.name}] removeWeightBelowMin with species: ${speciesName}`);
        await this.scrollAndClickIfExisting(this.removeWeightBelowButton(speciesName));
    }

    async openWeightDiscarded(speciesName: string) {
        logStep(`[${this.constructor.name}] openWeightDiscarded with species: ${speciesName}`);
        await this.openOptionalWeightField(
            this.weightDiscardedField(speciesName),
            this.addWeightDiscardedButton(speciesName),
        );
    }

    async enterWeightDiscarded(speciesName: string, value: string) {
        logStep(
            `[${this.constructor.name}] enterWeightDiscarded with species: ${speciesName} and weight: ${value}`,
        );
        await this.openOptionalWeightField(
            this.weightDiscardedField(speciesName),
            this.addWeightDiscardedButton(speciesName),
        );
        await this.enterFieldValue(this.weightDiscardedField(speciesName), value);
    }

    async removeWeightDiscarded(speciesName: string) {
        logStep(`[${this.constructor.name}] removeWeightDiscarded with species: ${speciesName}`);
        await this.scrollAndClickIfExisting(this.removeWeightDiscardedButton(speciesName));
    }

    async addSpecies() {
        await this.scrollAndClickIfExisting(this.addSpeciesButton);
    }

    async removeSpecies() {
        await this.scrollAndClickIfExisting(this.removeSpeciesButton);
    }
}

export default new RecordSpeciesWeightsPage();
