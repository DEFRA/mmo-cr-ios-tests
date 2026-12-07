import { SelectPortPage } from './selectPortPage.ts';

export class SelectPortDeparturePage extends SelectPortPage {
    protected override pageId = 'selectPort.departure';
    protected override readonly direction = 'departure';

    get departurePortHeading() {
        return this.staticText('CatchRecord.selectPort.departure.heading', {
            value: 'Select the port you set off from',
        });
    }
}

export default new SelectPortDeparturePage();
