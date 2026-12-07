import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddPortPage extends SearchDropdownPage {
    protected override pageId = 'addPort';

    get validationError() {
        return this.selector('Select a port from the list');
    }
}

export default new AddPortPage();
