import { SearchDropdownPage } from '../base/searchDropdownPage.ts';
import { logStep } from '../../common/logger.ts';

export class CatchLocationManualEntryPage extends SearchDropdownPage {
    protected override pageId = 'catchLocationManualEntry';

    get description() {
        return $('~Enter the statistical sub area where most of your catch was caught using Pots');
    }

    areaResult(code: string) {
        return this.dropdownResult(code);
    }

    get validationError() {
        return $('~Select a statistical subrectangle');
    }

    async searchForArea(term: string) {
        await this.enterSearchTerm(term, 'searchForArea');
    }

    async searchAndSelectArea(searchTerm: string, code: string) {
        logStep(`Searching for ${searchTerm} and selecting area ${code}`);
        await this.searchAndSelect(this.searchField, searchTerm, this.areaResult(code));
    }

    async selectArea(code: string, searchTerm?: string) {
        logStep('selectArea');
        await this.selectDropdownOption(code, searchTerm);
    }
}

export default new CatchLocationManualEntryPage();
