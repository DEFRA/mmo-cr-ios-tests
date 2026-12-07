import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class CatchLocationNearestAreasPage extends BaseCatchRecordPage {
    protected override pageId = 'catchLocationNearestAreas';

    headingForGear(gearName: string) {
        return this.staticText('CatchRecord.catchLocationNearestAreas.heading', {
            value: `Select the statistical sub area where the majority of your catch was caught using ${gearName}?`,
        });
    }

    get nearestAreasDescription() {
        return this.selector(
            'The statistical areas nearest to your departure port are shown below.',
        );
    }

    get selectAreaDescription() {
        return this.selector('Select the area where most of your catch was caught.');
    }

    get manualEntryHint() {
        return this.selector('If it is not listed, select Other to enter it.');
    }

    areaOption(area: string) {
        return this.selector(`CatchRecord.catchLocationNearestAreas.option.${area}`);
    }

    get otherOption() {
        return this.areaOption('other');
    }

    async selectArea(area: string) {
        logStep(`selectArea area=${area}`);
        const option =
            (await this.firstExisting(
                this.optionCandidates('CatchRecord.catchLocationNearestAreas.option', area),
            )) ?? this.areaOption(area);
        await this.scrollToElementIfExisting(option);
        await option.click();
    }

    async selectOther() {
        logStep('selectOther');
        await this.scrollToElement(this.otherOption);
        await this.otherOption.click();
    }
}

export default new CatchLocationNearestAreasPage();
