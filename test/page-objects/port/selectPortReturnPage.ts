import { SelectPortPage } from '../base/selectPortPage.ts';

export class SelectPortReturnPage extends SelectPortPage {
    protected override pageId = 'selectPort.return';
    protected override readonly direction = 'return';

    get description() {
        return $('~Select the port name, or the nearest port to where you returned.');
    }
}

export default new SelectPortReturnPage();
