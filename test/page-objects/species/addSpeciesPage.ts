import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddSpeciesPage extends SearchDropdownPage {
    protected override pageId = 'addSpecies';

    get emptyStateText() {
        return this.selector("You haven't added any species yet.");
    }

    get descriptionText() {
        return this.selector(
            'Select all species you caught, then enter the live weight for each. For example, Edible crab or Salmon.',
        );
    }

    get searchLabel() {
        return $(
            '//XCUIElementTypeStaticText[starts-with(@value, "Add species to vessel ")][last()]',
        );
    }

    get mistakenLink() {
        return this.selector('CatchRecord.addSpecies.mistakenLink');
    }

    get contactLink() {
        return this.selector('CatchRecord.addSpecies.contactLink');
    }

    get validationError() {
        return this.selector('CatchRecord.addSpecies.error');
    }
}

export default new AddSpeciesPage();
