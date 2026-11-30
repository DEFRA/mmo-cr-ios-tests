import { BaseCatchRecordPage } from './baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

/**
 * Shared base page for departure and return port selection screens.
 */
export abstract class SelectPortPage extends BaseCatchRecordPage {
    protected abstract readonly direction: 'departure' | 'return';

    get radioGroup() {
        return this.selector(`CatchRecord.${this.requirePageId()}.radioGroup`);
    }

    portOption(portName: string) {
        return this.selector(
            `CatchRecord.${this.requirePageId()}.option.${portName.toLowerCase()}`,
        );
    }

    get validationError() {
        return this.selector(`CatchRecord.${this.requirePageId()}.error`);
    }

    get addAnotherPortButton() {
        return this.selector(`CatchRecord.${this.requirePageId()}.addAnother`);
    }

    async selectPort(portName: string) {
        logStep(`${this.direction} port selection`);
        await this.clickFirstExisting(
            this.optionCandidates(`CatchRecord.${this.requirePageId()}.option`, portName),
            `Could not find ${this.direction} port option: ${portName}`,
        );
    }

    async addAnotherPort() {
        await this.addAnotherPortButton.click();
    }
}
