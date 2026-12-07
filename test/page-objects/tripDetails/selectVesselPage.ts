import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class SelectVesselPage extends BaseCatchRecordPage {
    protected override pageId = 'selectVessel';

    get selectVesselHeading() {
        return this.selector('Which vessel did you use?');
    }

    vesselOption(vesselName: string) {
        return this.selector(`CatchRecord.selectVessel.option.${vesselName.toLowerCase()}`);
    }

    async selectVessel(vesselName: 'ACHILLES' | 'HERCULES') {
        logStep(`selectVessel with vessel name: ${vesselName}`);
        await this.vesselOption(vesselName).click();
    }
}

export default new SelectVesselPage();
