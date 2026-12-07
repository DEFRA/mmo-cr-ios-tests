import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddGearPage extends SearchDropdownPage {
    protected override pageId = 'addGear';

    get addGearHeading() {
        return this.staticText('CatchRecord.addGear.heading', {
            value: 'Enter the gear you want to add to your list',
        });
    }

    override get searchField() {
        return $(
            '//XCUIElementTypeTextField[@name="Enter the gear you want to add to your list" or contains(@placeholderValue, "Type to search")]',
        );
    }

    get emptyStateText() {
        return this.selector('No gear added yet. Add gear used by this vessel.');
    }

    get exampleText() {
        return this.selector('For example, Bottom Trawl or Gillnet.');
    }

    get validationError() {
        return this.selector('Select the gear you want to add');
    }
}

export default new AddGearPage();
