import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';

export class LandingStoragePage extends BaseCatchRecordPage {
    protected override pageId = 'landingStorage';

    get description() {
        return this.selector(
            'For example, keeping white fish onboard for bait or storing shellfish in keep pots.',
        );
    }

    get validationError() {
        return this.selector('CatchRecord.landingStorage.error');
    }
}

export default new LandingStoragePage();
