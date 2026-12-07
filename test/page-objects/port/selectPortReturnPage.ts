import { SelectPortPage } from './selectPortPage.ts';

export class SelectPortReturnPage extends SelectPortPage {
    protected override pageId = 'selectPort.return';
    protected override readonly direction = 'return';

    get returnPortHeading() {
        return this.staticText('CatchRecord.selectPort.return.heading', {
            value: 'Select the port you returned to',
        });
    }
}

export default new SelectPortReturnPage();
