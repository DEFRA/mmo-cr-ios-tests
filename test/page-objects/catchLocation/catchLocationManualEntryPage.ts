import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class CatchLocationManualEntryPage extends SearchDropdownPage {
    protected override pageId = 'catchLocationManualEntry';

    get description() {
        return this.selector(
            'Enter the statistical sub area where most of your catch was caught using Pots',
        );
    }

    get validationError() {
        return this.selector('Select a statistical subrectangle');
    }
}

export default new CatchLocationManualEntryPage();
