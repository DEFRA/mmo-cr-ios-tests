import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import AddGearPage from '../gear/addGearPage.ts';
import SelectPortDeparturePage from './selectPortDeparturePage.ts';
import { logStep } from '../../common/logger.ts';

export class ConfirmSamePortPage extends BaseCatchRecordPage {
    protected override pageId = 'confirmSamePort';

    headingForPort(portName: string) {
        return $(
            `//XCUIElementTypeStaticText[@name="CatchRecord.confirmSamePort.heading" and @value="Was ${portName} the port or the closest port you set off from and returned to?"]`,
        );
    }

    get radioGroup() {
        return $('~CatchRecord.confirmSamePort.radioGroup');
    }

    get yesOption() {
        return this.yesNoOption('yes');
    }

    get noOption() {
        return this.yesNoOption('no');
    }

    async selectSamePort(option: 'yes' | 'no') {
        logStep(`selectSamePort option=${option}`);
        await this.yesNoOption(option).click();

        const nextPageHeading =
            option === 'yes' ? AddGearPage.heading : SelectPortDeparturePage.heading;
        await nextPageHeading.waitForDisplayed();
    }
}

export default new ConfirmSamePortPage();
