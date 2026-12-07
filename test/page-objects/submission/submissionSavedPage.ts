import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class SubmissionSavedPage extends BaseCatchRecordPage {
    protected override pageId = 'submissionSaved';

    override get heading() {
        return this.panel;
    }

    get panel() {
        return this.selector('CatchRecord.submissionSaved.panel');
    }

    get savedMessage() {
        return this.selector('Your catch record has been recorded');
    }

    get referenceLabel() {
        return this.selector('Your catch record reference');
    }

    getReferenceNumber(value: string) {
        return this.selector(value);
    }

    get sendHeading() {
        return this.selector('CatchRecord.submissionSaved.sendHeading');
    }

    get bodyText() {
        return this.selector('CatchRecord.submissionSaved.body');
    }

    get checkRecordsLink() {
        return this.selector('CatchRecord.submissionSaved.checkRecordsLink');
    }

    get checkRecordsBodyText() {
        return this.selector('CatchRecord.submissionSaved.checkRecordsBody');
    }

    get notice() {
        return this.selector('CatchRecord.submissionSaved.notice');
    }

    get noticeText() {
        return this.selector('You must record your catch within 24 hours of landing.');
    }

    get viewRecordsButton() {
        return this.selector('CatchRecord.submissionSaved.viewRecords');
    }

    async checkYourCatchRecords() {
        logStep('checkYourCatchRecords');
        await this.scrollToElement(this.checkRecordsLink);
        await this.checkRecordsLink.click();
    }

    async viewYourCatchRecords() {
        logStep('viewYourCatchRecords');
        await this.scrollToElement(this.viewRecordsButton);
        await this.viewRecordsButton.click();
    }
}

export default new SubmissionSavedPage();
