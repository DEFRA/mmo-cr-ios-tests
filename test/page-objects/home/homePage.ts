import { BasePage } from '../base/basePage.ts';
import { logStep } from '../../common/logger.ts';

export class HomePage extends BasePage {
    get catchRecordsHeading() {
        return this.selector('Your catch records');
    }

    get webServiceNote() {
        return this.selector('To edit trips or manage your account settings, use the web service.');
    }

    get emptyRecordsMessage() {
        return this.selector('Home.records.empty');
    }

    get tripEndDateHeader() {
        return this.selector('Trip end date');
    }

    get vesselHeader() {
        return this.selector('Vessel');
    }

    get statusHeader() {
        return this.selector('Status');
    }

    get createdByHeader() {
        return this.selector('Created by');
    }

    get pagination() {
        return this.selector('Pagination');
    }

    paginationPage(pageNumber: number) {
        return this.selector(`Home.pagination.page.${String(pageNumber)}`);
    }

    get currentPage() {
        return this.paginationPage(1);
    }

    get paginationSummary() {
        return this.selector('Home.pagination.showing');
    }

    get howToRecordLink() {
        return this.selector('Home.howToRecord');
    }

    get whatYouNeedToDoHeading() {
        return this.selector('What you need to do');
    }

    get statusHelpLink() {
        return this.selector('Home.statusHelp');
    }

    get unsentStatusDescription() {
        return this.selector('Saved on your device and not yet submitted.');
    }

    get createRecordButton() {
        return this.selector('Home.createRecordButton');
    }

    get warningBox() {
        return this.selector('Home.warningBox');
    }

    get contactDefraLink() {
        return this.selector('Contact Defra');
    }

    get tripsScrollView() {
        return $('//XCUIElementTypeScrollView');
    }

    tableRowDate(rowIndex: number) {
        return this.selector(`Home.table.row.${String(rowIndex)}.date`);
    }

    tableRowText(rowIndex: number, text: string) {
        return this.staticText(text, { value: text, index: rowIndex + 1 });
    }

    tableRowStatus(rowIndex: number, status: string) {
        const bare = status.replace(/^Status:\s*/, '');
        const prefixed = `Status: ${bare}`;
        return $(
            `(//XCUIElementTypeStaticText[(@name="${bare}" or @name="${prefixed}") and (@value="${bare}" or @value="${prefixed}")])[${String(rowIndex + 1)}]`,
        );
    }

    async openTrip(rowIndex: number) {
        logStep('openTrip');
        await this.tableRowDate(rowIndex).click();
    }

    async openHowToRecord() {
        logStep('openHowToRecord');
        await this.howToRecordLink.click();
    }

    async openStatusHelp() {
        logStep('openStatusHelp');
        await this.statusHelpLink.click();
    }

    async clickCreateRecordButton() {
        logStep('clickCreateRecordButton');
        await this.scrollAndClickIfExisting(this.createRecordButton);
    }

    async goToNotifications() {
        logStep('goToNotifications');
        await this.notificationsTab.click();
    }

    async goToSettings() {
        logStep('goToSettings');
        await this.settingsTab.click();
    }

    async switchToWelsh() {
        logStep('switchToWelsh');
        await this.languageToggle.click();
    }
}

export default new HomePage();
