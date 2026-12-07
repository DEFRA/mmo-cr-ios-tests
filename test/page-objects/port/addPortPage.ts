import { SearchDropdownPage } from '../base/searchDropdownPage.ts';

export class AddPortPage extends SearchDropdownPage {
    protected override pageId = 'addPort';

    get departurePortHeading() {
        return this.staticText('CatchRecord.addPort.heading', {
            value: 'Enter the port or closest port you set off from',
        });
    }

    override get searchField() {
        return $(
            '//XCUIElementTypeTextField[@name="Enter the port or closest port you set off from" or @placeholderValue="Type to search (minimum 2 characters)"]',
        );
    }

    get validationError() {
        return this.selector('Select a port from the list');
    }
}

export default new AddPortPage();
