import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddSpeciesPage extends SearchDropdownPage {
    protected override pageId = 'addSpecies';

    headingForGear(gearName: string) {
        return this.staticText('CatchRecord.addSpecies.heading', {
            value: `Which species did you catch with ${gearName}?`,
        });
    }

    get descriptionText() {
        return this.selector(
            'Select all the species you caught, with or without catch limits. Then enter estimated live weights. Landed weights can be converted to live weights by multiplying them by a conversion factor.',
        );
    }

    override get searchField() {
        return $(
            '//XCUIElementTypeTextField[starts-with(@name, "Which species did you catch with ") or contains(@placeholderValue, "Type to search")]',
        );
    }

    get validationError() {
        return this.selector('CatchRecord.addSpecies.error');
    }
}

export default new AddSpeciesPage();
