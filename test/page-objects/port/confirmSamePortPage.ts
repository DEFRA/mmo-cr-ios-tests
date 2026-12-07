import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';

export class ConfirmSamePortPage extends BaseCatchRecordPage {
    protected override pageId = 'confirmSamePort';

    headingForPort(portName: string) {
        return this.staticText('CatchRecord.confirmSamePort.heading', {
            value: `Was ${portName} the port or the closest port you set off from and returned to?`,
        });
    }
}

export default new ConfirmSamePortPage();
