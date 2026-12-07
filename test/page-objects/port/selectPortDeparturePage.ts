import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class SelectPortDeparturePage extends BaseCatchRecordPage {
    protected override pageId = 'selectPort.departure';

    get description() {
        return $('~Select a port name or the nearest port to where you left.');
    }

    get radioGroup() {
        return $('~CatchRecord.selectPort.departure.radioGroup');
    }

    portOption(portName: string) {
        return this.selector(`CatchRecord.selectPort.departure.option.${portName.toLowerCase()}`);
    }
    get validationError() {
        return $('~CatchRecord.selectPort.departure.error');
    }

    get addAnotherPortButton() {
        return $('~CatchRecord.selectPort.departure.addAnother');
    }

    async selectPort(portName: string) {
        logStep('port selection');
        await this.clickFirstExisting(
            this.optionCandidates('CatchRecord.selectPort.departure.option', portName),
            `Could not find departure port option: ${portName}`,
        );
    }

    async addAnotherPort() {
        await this.addAnotherPortButton.click();
    }
}

export default new SelectPortDeparturePage();
