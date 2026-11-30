import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class LandingStoragePage extends BaseCatchRecordPage {
    protected override pageId = 'landingStorage';

    get description() {
        return $(
            '~For example, keeping white fish onboard for bait or storing shellfish in keep pots.',
        );
    }

    get radioGroup() {
        return $('~CatchRecord.landingStorage.radioGroup');
    }

    get yesOption() {
        return this.yesNoOption('yes');
    }

    get noOption() {
        return this.yesNoOption('no');
    }

    get validationError() {
        return $('~CatchRecord.landingStorage.error');
    }

    async selectLandingStorage(option: 'yes' | 'no') {
        logStep(`selectLandingStorage with option: ${option}`);
        await this.yesNoOption(option).click();
    }
}

export default new LandingStoragePage();
