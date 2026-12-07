import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';

export class LandingStoragePage extends BaseCatchRecordPage {
    protected override pageId = 'landingStorage';

    get landingStorageHeading() {
        return this.staticText('CatchRecord.landingStorage.heading', {
            value: 'Is there any catch from this trip that you will not be landing straight away?',
        });
    }

    get validationError() {
        return this.selector('CatchRecord.landingStorage.error');
    }
}

export default new LandingStoragePage();
