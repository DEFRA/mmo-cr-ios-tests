import { SelectPortPage } from '../base/selectPortPage.ts';

export class SelectPortDeparturePage extends SelectPortPage {
    protected override pageId = 'selectPort.departure';
    protected override readonly direction = 'departure';

    get description() {
        return $('~Select a port name or the nearest port to where you left.');
    }
}

export default new SelectPortDeparturePage();
