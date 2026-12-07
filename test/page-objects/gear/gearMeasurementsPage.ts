import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class GearMeasurementsPage extends BaseCatchRecordPage {
    protected override pageId = 'gearMeasurements';

    get wholeNumbersText() {
        return this.selector('All gear measurements must be whole numbers.');
    }

    get meshSizeLabel() {
        return $(
            '//XCUIElementTypeStaticText[starts-with(@name, "CatchRecord.gearMeasurements.field.") and (@label="Mesh size" or @name="CatchRecord.gearMeasurements.field.meshSize")]',
        );
    }

    get meshSizeField() {
        return $(
            '//XCUIElementTypeTextField[@name="CatchRecord.gearMeasurements.field.meshSize"] | //XCUIElementTypeStaticText[starts-with(@name, "CatchRecord.gearMeasurements.field.") and @label="Mesh size"]/following-sibling::XCUIElementTypeTextField[1]',
        );
    }
    async enterMeshSize(value: string) {
        logStep('enterMeshSize');
        await this.meshSizeField.setValue(value);
    }
}

export default new GearMeasurementsPage();
