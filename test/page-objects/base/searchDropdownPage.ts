import { BaseCatchRecordPage } from './baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

/**
 * Shared base page for catch-record screens using SearchDropdownField type-ahead inputs.
 */
export abstract class SearchDropdownPage extends BaseCatchRecordPage {
    get searchField() {
        return $(
            '//XCUIElementTypeTextField[@placeholderValue="Type to search (minimum 2 characters)"]',
        );
    }

    protected dropdownResult(value: string) {
        return this.selector(`SearchDropdownField.result.${value}`);
    }

    protected async enterSearchTerm(term: string, stepName: string) {
        logStep(stepName);
        await this.searchField.setValue(term);
    }

    protected async selectDropdownOption(value: string, searchTerm?: string) {
        const term = searchTerm || value.substring(0, 2);
        await this.searchAndSelect(this.searchField, term, this.dropdownResult(value));
    }
}
