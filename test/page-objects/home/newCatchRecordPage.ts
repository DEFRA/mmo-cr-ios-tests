import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class NewCatchRecordPage extends BaseCatchRecordPage {
    protected override pageId = 'draftAction';

    override get heading() {
        return this.questionText;
    }

    get questionText() {
        return this.selector('What do you want to do with your draft record?');
    }

    get completeThisRecordOption() {
        return this.selector('CatchRecord.draftAction.option.complete');
    }

    get deleteThisRecordOption() {
        return this.selector('CatchRecord.draftAction.option.delete');
    }

    get deleteConfirmationSheet() {
        return $('//XCUIElementTypeSheet[@name="Delete this draft record?"]');
    }

    get deleteConfirmationText() {
        return this.selector('This cannot be undone.');
    }

    get deleteConfirmButton() {
        return $(
            '//XCUIElementTypeButton[@name="CatchRecord.draftAction.deleteConfirm" and @accessible="true"]',
        );
    }

    get dismissDeleteSheetRegion() {
        return this.selector('PopoverDismissRegion');
    }

    async chooseCompleteThisRecord() {
        logStep('chooseCompleteThisRecord');
        await this.completeThisRecordOption.click();
        await this.continueToNextStep();
    }

    async chooseDeleteThisRecord() {
        logStep('chooseDeleteThisRecord');
        await this.deleteThisRecordOption.click();
        await this.continueToNextStep();
    }

    async confirmDeleteDraftRecord() {
        logStep('confirmDeleteDraftRecord');
        await this.deleteConfirmationSheet.waitForDisplayed({ timeout: 10000 });
        await this.deleteConfirmationText.waitForExist({ timeout: 10000 });
        await this.deleteConfirmButton.waitForExist({ timeout: 10000 });
        await this.deleteConfirmButton.click();
    }
}

export default new NewCatchRecordPage();
