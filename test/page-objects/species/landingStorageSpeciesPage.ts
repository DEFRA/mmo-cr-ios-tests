import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class LandingStorageSpeciesPage extends BaseCatchRecordPage {
    protected override pageId = 'landingStorageSpecies';

    get landingStorageSpeciesHeading() {
        return this.staticText('CatchRecord.landingStorageSpecies.heading', {
            value: 'Which species from this trip are you not landing straight away?',
        });
    }

    get description() {
        return this.selector(
            'For example, keeping white fish onboard for bait or storing shellfish in keep pots.',
        );
    }

    speciesOption(speciesName: string) {
        return this.selector(
            `CatchRecord.landingStorageSpecies.option.${speciesName.toLowerCase()}`,
        );
    }

    weightLabel(speciesName: string) {
        return this.staticText(
            `CatchRecord.landingStorageSpecies.weight.${speciesName.toLowerCase()}`,
        );
    }

    weightField(speciesName: string) {
        return this.textField(
            `CatchRecord.landingStorageSpecies.weight.${speciesName.toLowerCase()}`,
        );
    }

    async enterWeight(speciesName: string, value: string) {
        logStep(`enterLandingStorageWeight species=${speciesName} weight=${value}`);
        const option = this.speciesOption(speciesName);
        await this.scrollToElementIfExisting(option);
        await option.waitForDisplayed({ timeout: 10000 });
        const isAlreadySelected =
            (await option.isSelected()) || (await option.getAttribute('value')) === '1';
        if (!isAlreadySelected) {
            await option.click();
        }

        const field = this.weightField(speciesName);
        await this.scrollToElementIfExisting(field);
        await field.waitForDisplayed({ timeout: 10000 });
        await field.setValue(value);
    }
}

export default new LandingStorageSpeciesPage();
