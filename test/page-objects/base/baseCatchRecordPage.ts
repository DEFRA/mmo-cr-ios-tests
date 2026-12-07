import { BasePage } from './basePage.ts';
import { logStep } from '../../common/logger.ts';

export class BaseCatchRecordPage extends BasePage {
    protected pageId?: string;

    protected requirePageId(): string {
        if (!this.pageId) throw new Error('pageId not defined');
        return this.pageId;
    }

    get referenceNumber() {
        return this.selector(`CatchRecord.${this.requirePageId()}.referenceNumber`);
    }

    get heading() {
        return this.selector(`CatchRecord.${this.requirePageId()}.heading`);
    }

    get saveContinueButton() {
        return this.selector(`CatchRecord.${this.requirePageId()}.saveContinue`);
    }

    get radioGroup() {
        return this.selector(`CatchRecord.${this.requirePageId()}.radioGroup`);
    }

    radioOption(option: 'yes' | 'no') {
        return this.selector(`CatchRecord.${this.requirePageId()}.option.${option}`);
    }

    get yesOption() {
        return this.radioOption('yes');
    }

    get noOption() {
        return this.radioOption('no');
    }

    async selectYesNo(option: 'yes' | 'no') {
        logStep(`selectYesNo option=${option}`);
        await this.radioOption(option).click();
    }

    async continueToNextStep() {
        logStep('continueToNextStep');
        await this.scrollAndClickIfExisting(this.saveContinueButton);
    }

    get backButton() {
        return this.selector('ViewHeader.backButton');
    }

    get newCatchRecordHeading() {
        return this.selector('New catch record');
    }

    protected async searchAndSelect(
        searchField: ReturnType<typeof $>,
        term: string,
        result: ReturnType<typeof $>,
    ) {
        logStep(`Searching for term "${term}" and selecting result`);
        await searchField.setValue(term);
        await result.waitForExist({ timeout: 10000 });
        await this.scrollToElementIfExisting(result);
        await result.waitForDisplayed({ timeout: 10000 });
        await result.click();
    }

    protected optionCandidates(prefix: string, name: string) {
        const normalized = name.toLowerCase();
        return [
            this.selector(`${prefix}.${normalized}`),
            this.selector(`${prefix}.${name}`),
            this.selector(name),
            this.selector(`${prefix}.${normalized.replace(/\s+/g, '')}`),
        ];
    }

    protected async firstExisting(candidates: ReturnType<typeof $>[]) {
        for (const candidate of candidates) {
            if (await candidate.isExisting()) {
                return candidate;
            }
        }
        return null;
    }
}
