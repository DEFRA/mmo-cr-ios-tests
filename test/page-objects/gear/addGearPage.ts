import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddGearPage extends SearchDropdownPage {
    protected override pageId = 'addGear';

    get emptyStateText() {
        return this.selector('No gear added yet. Add gear used by this vessel.');
    }

    get exampleText() {
        return this.selector('For example, Bottom Trawl or Gillnet.');
    }

    get searchLabel() {
        return this.selector('CatchRecord.addGear.search');
    }

    get validationError() {
        return this.selector('Select the gear you want to add');
    }
}

export default new AddGearPage();
