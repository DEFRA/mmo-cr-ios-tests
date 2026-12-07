import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class RemoveGearPage extends BaseCatchRecordPage {
    protected override pageId = 'removeGear';

    headingForVessel(vessel: string) {
        return this.staticText('CatchRecord.removeGear.heading', {
            value: `Remove gear from vessel ${vessel}`,
        });
    }

    get description() {
        return this.selector('Select all that apply');
    }

    get optionsGroup() {
        return this.selector('CatchRecord.removeGear.options');
    }

    gearOption(code: string) {
        return this.selector(`CatchRecord.removeGear.option.${code.toLowerCase()}`);
    }

    get continueButton() {
        return this.selector('CatchRecord.removeGear.continue');
    }

    override get saveContinueButton() {
        return this.continueButton;
    }

    async selectGear(code: string) {
        logStep(`selectGear code=${code}`);
        const option =
            (await this.firstExisting(
                this.optionCandidates('CatchRecord.removeGear.option', code),
            )) ?? this.gearOption(code);
        await this.scrollToElementIfExisting(option);
        await option.click();
    }

    async continue() {
        logStep('continue');
        await this.scrollAndClickIfExisting(this.continueButton);
    }
}

export default new RemoveGearPage();
