import { SelectPortPage } from './selectPortPage.ts';

export class SelectPortReturnPage extends SelectPortPage {
    protected override pageId = 'selectPort.return';
    protected override readonly direction = 'return';

    get description() {
        return this.selector('Select the port name, or the nearest port to where you returned.');
    }
}

export default new SelectPortReturnPage();
