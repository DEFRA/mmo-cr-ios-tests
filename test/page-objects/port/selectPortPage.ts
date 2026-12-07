import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

/** Base page for selecting a departure or return port. */
export abstract class SelectPortPage extends BaseCatchRecordPage {
    protected abstract readonly direction: 'departure' | 'return';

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
        logStep(`addAnother ${this.direction} port`);
        await this.addAnotherPortButton.click();
    }
}
