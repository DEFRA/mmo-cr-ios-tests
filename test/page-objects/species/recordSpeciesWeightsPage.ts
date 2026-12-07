import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export type WeightKind = 'weightAbove' | 'weightBelow' | 'weightDiscarded';
type AdditionalWeightKind = 'Below' | 'Discarded';

function containsTextPredicate(fragments: readonly string[]): string {
    return fragments
        .map(
            (text) =>
                `(name CONTAINS "${text}" OR label CONTAINS "${text}" OR value CONTAINS "${text}")`,
        )
        .join(' OR ');
}

const WEIGHT_ERROR_FRAGMENTS: Record<string, readonly string[]> = {
    'blank weight': [
        'Enter the weight above minimum size retained',
        'Enter the Weight',
        'Weight above minimum',
    ],
    'discarded higher than retained': ['must be higher'],
    'decimal places': ['decimal', 'whole number'],
    'more than 0kg': ['more than 0kg', 'more the 0KG'],
    'over 10,000kg': ['10,000'],
    'not a number': ['must be a number', 'whole number'],
};

export class RecordSpeciesWeightsPage extends BaseCatchRecordPage {
    protected override pageId = 'recordSpeciesWeights';

    headingForGear(gearName: string) {
        return this.staticText('CatchRecord.recordSpeciesWeights.heading', {
            value: `Which species did you catch with ${gearName}?`,
        });
    }

    get description() {
        return this.selector(
            'Select all the species you caught, with or without catch limits. Then enter estimated live weights. Landed weights can be converted to live weights by multiplying them by a conversion factor.',
        );
    }

    speciesOption(speciesName: string) {
        return this.selector(
            `CatchRecord.recordSpeciesWeights.option.${speciesName.toLowerCase()}`,
        );
    }

    errorSummaryItem(index: number) {
        return this.selector(`CatchRecord.recordSpeciesWeights.errorSummary.item.${String(index)}`);
    }

    private weightLabel(kind: WeightKind, speciesName: string) {
        return this.staticText(
            `CatchRecord.recordSpeciesWeights.${kind}.${speciesName.toLowerCase()}`,
            { index: 1 },
        );
    }

    private weightField(kind: WeightKind, speciesName: string) {
        return this.textField(
            `CatchRecord.recordSpeciesWeights.${kind}.${speciesName.toLowerCase()}`,
        );
    }

    private weightError(kind: WeightKind, speciesName: string) {
        return this.staticText(
            `CatchRecord.recordSpeciesWeights.${kind}.${speciesName.toLowerCase()}`,
            { index: 2 },
        );
    }

    private toggleAdditionalWeightButton(
        action: 'add' | 'remove',
        kind: AdditionalWeightKind,
        speciesName: string,
    ) {
        return this.selector(
            `CatchRecord.recordSpeciesWeights.${action}${kind}.${speciesName.toLowerCase()}`,
        );
    }

    weightAboveLabel(speciesName: string) {
        return this.weightLabel('weightAbove', speciesName);
    }

    weightAboveField(speciesName: string) {
        return this.weightField('weightAbove', speciesName);
    }

    weightAboveError(speciesName: string) {
        return this.weightError('weightAbove', speciesName);
    }

    weightBelowLabel(speciesName: string) {
        return this.weightLabel('weightBelow', speciesName);
    }

    weightBelowField(speciesName: string) {
        return this.weightField('weightBelow', speciesName);
    }

    weightBelowError(speciesName: string) {
        return this.weightError('weightBelow', speciesName);
    }

    weightDiscardedLabel(speciesName: string) {
        return this.weightLabel('weightDiscarded', speciesName);
    }

    weightDiscardedField(speciesName: string) {
        return this.weightField('weightDiscarded', speciesName);
    }

    weightDiscardedError(speciesName: string) {
        return this.weightError('weightDiscarded', speciesName);
    }

    addWeightBelowButton(speciesName: string) {
        return this.toggleAdditionalWeightButton('add', 'Below', speciesName);
    }

    removeWeightBelowButton(speciesName: string) {
        return this.toggleAdditionalWeightButton('remove', 'Below', speciesName);
    }

    addWeightDiscardedButton(speciesName: string) {
        return this.toggleAdditionalWeightButton('add', 'Discarded', speciesName);
    }

    removeWeightDiscardedButton(speciesName: string) {
        return this.toggleAdditionalWeightButton('remove', 'Discarded', speciesName);
    }

    get validationError() {
        return this.selector('CatchRecord.recordSpeciesWeights.selectionError');
    }

    get addSpeciesButton() {
        return this.selector('CatchRecord.recordSpeciesWeights.addSpecies');
    }

    get removeSpeciesButton() {
        return this.selector('CatchRecord.recordSpeciesWeights.removeSpecies');
    }

    get removeSpeciesHeading() {
        return this.selector('CatchRecord.removeSpecies.heading');
    }

    private errorSummaryMessage(fragments: readonly string[]) {
        return $(
            `-ios predicate string:name BEGINSWITH "CatchRecord.recordSpeciesWeights.errorSummary.item." AND (${containsTextPredicate(fragments)})`,
        );
    }

    private async getElementText(element: ReturnType<typeof $>): Promise<string> {
        return (
            (await element.getText()) ||
            (await element.getAttribute('label')) ||
            (await element.getAttribute('value')) ||
            ''
        );
    }

    async assertFieldAndSummaryError(
        kind: WeightKind,
        speciesName: string,
        error: string,
    ): Promise<void> {
        const fragments = WEIGHT_ERROR_FRAGMENTS[error];
        if (!fragments) {
            throw new Error(
                `Unknown weight error "${error}". Expected one of: ${Object.keys(WEIGHT_ERROR_FRAGMENTS).join(', ')}`,
            );
        }

        const summaryError = this.errorSummaryMessage(fragments);
        await this.scrollToElementIfExisting(summaryError);
        await expect(summaryError).toBeDisplayed();

        const fieldError = this.weightError(kind, speciesName);
        await this.scrollToElementIfExisting(fieldError);
        await expect(fieldError).toBeDisplayed();
        const fieldErrorText = await this.getElementText(fieldError);
        expect(fragments.some((fragment) => fieldErrorText.includes(fragment))).toBe(true);
    }

    weightErrorContaining(text: string) {
        return $(
            `-ios predicate string:type == "XCUIElementTypeStaticText" AND (${containsTextPredicate([text])})`,
        );
    }

    weightValidationMessage(error: string) {
        const fragments = WEIGHT_ERROR_FRAGMENTS[error];
        if (!fragments) {
            throw new Error(
                `Unknown weight error "${error}". Expected one of: ${Object.keys(WEIGHT_ERROR_FRAGMENTS).join(', ')}`,
            );
        }
        return $(
            `-ios predicate string:type == "XCUIElementTypeStaticText" AND (${containsTextPredicate(fragments)})`,
        );
    }

    private async scrollAndFill(field: ReturnType<typeof $>, value: string) {
        await this.scrollToElementIfExisting(field);
        await field.waitForDisplayed({ timeout: 10000 });
        await field.setValue(value);
    }

    private async openOptionalWeightField(kind: AdditionalWeightKind, speciesName: string) {
        const fieldKind: WeightKind = kind === 'Below' ? 'weightBelow' : 'weightDiscarded';
        const field = this.weightField(fieldKind, speciesName);
        if (!(await field.isExisting())) {
            const addButton = this.toggleAdditionalWeightButton('add', kind, speciesName);
            await this.scrollToElement(addButton);
            await addButton.click();
        }
        return field;
    }

    private async enterAdditionalWeight(
        kind: AdditionalWeightKind,
        speciesName: string,
        value: string,
    ) {
        logStep(`enterWeight${kind} species=${speciesName} weight=${value}`);
        const field = await this.openOptionalWeightField(kind, speciesName);
        await this.scrollAndFill(field, value);
    }

    private async scrollOptionIntoView(option: ReturnType<typeof $>) {
        await option.waitForExist({ timeout: 10000 });
        for (let i = 0; i < 10; i++) {
            if (await option.isDisplayed()) {
                return;
            }
            const [{ y }, { height }] = await Promise.all([option.getLocation(), option.getSize()]);
            if (y >= 120 && y + height <= 780) {
                return;
            }
            await browser.execute('mobile: swipe', { direction: y < 120 ? 'down' : 'up' });
        }
    }

    async tapSpecies(speciesName: string) {
        logStep(`tapSpecies species=${speciesName}`);
        const option = this.speciesOption(speciesName);
        await this.scrollOptionIntoView(option);
        await option.click();
    }

    async openWeightBelowMin(speciesName: string) {
        logStep(`openWeightBelowMin species=${speciesName}`);
        await this.openOptionalWeightField('Below', speciesName);
    }

    async openWeightDiscarded(speciesName: string) {
        logStep(`openWeightDiscarded species=${speciesName}`);
        await this.openOptionalWeightField('Discarded', speciesName);
    }

    async enterWeight(speciesName: string, value: string) {
        logStep(`enterWeight species=${speciesName} weight=${value}`);
        const option = this.speciesOption(speciesName);
        await this.scrollOptionIntoView(option);
        const isAlreadySelected =
            (await option.isSelected()) || (await option.getAttribute('value')) === '1';
        if (!isAlreadySelected) {
            await option.click();
        }
        await this.scrollAndFill(this.weightAboveField(speciesName), value);
    }

    async enterWeightBelowMin(speciesName: string, value: string) {
        await this.enterAdditionalWeight('Below', speciesName, value);
    }

    async removeWeightBelowMin(speciesName: string) {
        logStep(`removeWeightBelowMin species=${speciesName}`);
        await this.scrollAndClickIfExisting(this.removeWeightBelowButton(speciesName));
    }

    async enterWeightDiscarded(speciesName: string, value: string) {
        await this.enterAdditionalWeight('Discarded', speciesName, value);
    }

    async removeWeightDiscarded(speciesName: string) {
        logStep(`removeWeightDiscarded species=${speciesName}`);
        await this.scrollAndClickIfExisting(this.removeWeightDiscardedButton(speciesName));
    }

    async addSpecies() {
        await this.scrollAndClickIfExisting(this.addSpeciesButton);
    }

    async removeSpecies() {
        logStep('removeSpecies');
        await this.scrollToElement(this.removeSpeciesButton);
        await this.removeSpeciesButton.click();
    }
}

export default new RecordSpeciesWeightsPage();
