import { SearchDropdownPage } from '../base/searchDropdownPage.ts';
import { logStep } from '../../common/logger.ts';

export class AddGearPage extends SearchDropdownPage {
    protected override pageId = 'addGear';

    get emptyStateText() {
        return $('~No gear added yet. Add gear used by this vessel.');
    }

    get exampleText() {
        return $('~For example, Bottom Trawl or Gillnet.');
    }

    get searchLabel() {
        return $('~CatchRecord.addGear.search');
    }

    get validationError() {
        return $('~Select the gear you want to add');
    }

    gearResult(gearName: string) {
        return this.dropdownResult(gearName);
    }

    async enterGearSearch(term: string) {
        await this.enterSearchTerm(term, 'enterGearSearch');
    }

    async searchAndSelectGear(searchTerm: string, gearName: string) {
        logStep(`Searching for ${searchTerm} and selecting gear ${gearName}`);
        await this.searchAndSelect(this.searchField, searchTerm, this.gearResult(gearName));
    }

    async selectGear(gearName: string, searchTerm?: string) {
        logStep(`selectGear with gear name: ${gearName}`);
        await this.selectDropdownOption(gearName, searchTerm);
    }
}

export default new AddGearPage();
