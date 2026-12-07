import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class SelectGearPage extends BaseCatchRecordPage {
    protected override pageId = 'selectGear';

    get description() {
        return this.selector('Select all the gears used on your vessel.');
    }

    get checkboxGroup() {
        return this.selector('CatchRecord.selectGear.checkboxGroup');
    }

    gearOption(code: string) {
        return this.selector(`CatchRecord.selectGear.option.${code.toLowerCase()}`);
    }

    gearLabel(gearName: string) {
        return this.selector(gearName);
    }

    meshDetailText(meshSize: string) {
        return this.selector(`Mesh size (mm): ${meshSize}`);
    }

    gearVariableLabel(gearCode: string, variableName: string) {
        return this.selector(
            `CatchRecord.selectGear.variable.${gearCode.toLowerCase()}.${variableName}`,
        );
    }

    gearVariableField(gearCode: string, variableName: string) {
        return this.textField(
            `CatchRecord.selectGear.variable.${gearCode.toLowerCase()}.${variableName}`,
        );
    }

    get validationError() {
        return this.selector('CatchRecord.selectGear.error');
    }

    get addAnotherGearButton() {
        return this.selector('CatchRecord.selectGear.addAnother');
    }

    get removeGearButton() {
        return this.selector('CatchRecord.selectGear.removeGear');
    }

    async findGearOption(gearCode: string) {
        return this.firstExisting(this.optionCandidates('CatchRecord.selectGear.option', gearCode));
    }

    async selectGear(gearCode: string) {
        logStep(`selectGear code: ${gearCode}`);
        const option = (await this.findGearOption(gearCode)) ?? this.gearOption(gearCode);
        await this.scrollToElementIfExisting(option);
        await option.click();
    }

    async enterGearVariable(gearCode: string, variableName: string, value: string) {
        logStep(`enterGearVariable code: ${gearCode} var: ${variableName}`);
        await this.gearVariableField(gearCode, variableName).setValue(value);
    }

    async addAnotherGear() {
        logStep('addAnotherGear');
        await this.scrollToElement(this.addAnotherGearButton);
        await this.addAnotherGearButton.click();
    }

    async removeGear() {
        logStep('removeGear');
        await this.scrollToElement(this.removeGearButton);
        await this.removeGearButton.click();
    }
}

export default new SelectGearPage();
