import { BaseCatchRecordPage } from './baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

/** Base page for catch-record screens with a search-and-select dropdown field. */
export abstract class SearchDropdownPage extends BaseCatchRecordPage {
    get searchField() {
        return $('//XCUIElementTypeTextField[contains(@placeholderValue, "Type to search")]');
    }

    searchResult(value: string) {
        return this.selector(`SearchDropdownField.result.${value}`);
    }

    async enterSearch(term: string) {
        logStep(`enterSearch term="${term}"`);
        await this.searchField.setValue(term);
    }

    async searchAndSelectResult(searchTerm: string, value: string) {
        logStep(`Searching for "${searchTerm}" and selecting "${value}"`);
        await this.searchAndSelect(this.searchField, searchTerm, this.searchResult(value));
    }

    async selectFromSearch(value: string, searchTerm?: string) {
        logStep(`selectFromSearch value="${value}"`);
        const term = searchTerm || value.substring(0, 2);
        await this.searchAndSelectResult(term, value);
    }
}
