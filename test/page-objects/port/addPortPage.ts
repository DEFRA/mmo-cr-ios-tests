import { SearchDropdownPage } from '../base/searchDropdownPage.ts';
import { logStep } from '../../common/logger.ts';

export class AddPortPage extends SearchDropdownPage {
    protected override pageId = 'addPort';

    get validationError() {
        return $('~Select a port from the list');
    }

    portResult(portName: string) {
        return this.dropdownResult(portName);
    }

    async enterPortSearch(term: string) {
        await this.enterSearchTerm(term, 'enterPortSearch');
    }

    async searchAndSelectPort(searchTerm: string, portName: string) {
        logStep(`Searching for ${searchTerm} and selecting port ${portName}`);
        await this.searchAndSelect(this.searchField, searchTerm, this.portResult(portName));
    }

    async selectPort(portName: string, searchTerm?: string) {
        logStep(`selectPort with port name: ${portName}`);
        await this.selectDropdownOption(portName, searchTerm);
    }
}

export default new AddPortPage();
