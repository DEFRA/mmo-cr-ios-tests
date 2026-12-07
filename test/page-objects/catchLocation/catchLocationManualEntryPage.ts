import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class CatchLocationManualEntryPage extends SearchDropdownPage {
    protected override pageId = 'catchLocationManualEntry';

    headingForGear(gearName: string) {
        return this.staticText('CatchRecord.catchLocationManualEntry.heading', {
            value: `Enter the statistical sub area where most of your catch was caught using ${gearName}`,
        });
    }

    descriptionForGear(gearName: string) {
        return this.selector(
            `Enter the statistical sub area where most of your catch was caught using ${gearName}`,
        );
    }

    get description() {
        return $(
            '//XCUIElementTypeStaticText[starts-with(@name, "Enter the statistical sub area where most of your catch was caught using ")]',
        );
    }

    get validationError() {
        return this.selector('Select a statistical subrectangle');
    }
}

export default new CatchLocationManualEntryPage();
