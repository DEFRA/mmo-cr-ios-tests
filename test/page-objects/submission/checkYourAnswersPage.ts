import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class CheckYourAnswersPage extends BaseCatchRecordPage {
    protected override pageId = 'checkYourAnswers';

    get tripSection() {
        return this.selector('CatchRecord.checkYourAnswers.section.trip');
    }

    get gearSection() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.section.gear."',
        );
    }

    get speciesCaughtSection() {
        return $('-ios predicate string:name == "Species"');
    }

    get speciesNotLandedSection() {
        return this.selector('CatchRecord.checkYourAnswers.section.speciesNotLanded');
    }

    summaryValue(value: string) {
        return this.selector(value);
    }

    weightValue(value: string) {
        return this.selector(`${value} kg`);
    }

    get weightAboveLabel() {
        return this.selector('Weight above minimum size retained');
    }

    get weightBelowLabel() {
        return this.selector('Weight below minimum size retained');
    }

    get weightDiscardedLabel() {
        return this.selector('Weight legally discarded');
    }

    get weightKeptOnboardLabel() {
        return this.selector('Weight kept onboard or in keep pots');
    }

    get declarationNotice() {
        return this.selector('CatchRecord.checkYourAnswers.declaration.notice');
    }

    get declarationStatement() {
        return this.selector("By submitting your catch record, you're confirming");
    }

    get declarationBulletList() {
        return this.selector('CatchRecord.checkYourAnswers.declaration.bulletList');
    }

    get landedWeightAccuracyText() {
        return this.selector('The weight of fish you have landed is accurate');
    }

    get permittedToleranceText() {
        return this.selector('This is within permitted tolerance levels');
    }

    get inaccurateRecordingActionText() {
        return this.selector(
            'Fishing authorities may take action in respect of inaccurate catch recording',
        );
    }

    get acceptAndSubmitButton() {
        return this.selector('CatchRecord.checkYourAnswers.accept');
    }

    async acceptAndSubmit() {
        logStep('acceptAndSubmit');
        await this.scrollToElement(this.acceptAndSubmitButton);
        await this.acceptAndSubmitButton.click();
    }

    get changeTripVesselButton() {
        return this.selector('CatchRecord.checkYourAnswers.change.trip.vessel');
    }

    get changeDepartureDateButton() {
        return this.selector('CatchRecord.checkYourAnswers.change.trip.departureDate');
    }

    get changeReturnDateButton() {
        return this.selector('CatchRecord.checkYourAnswers.change.trip.returnDate');
    }

    get changeDeparturePortButton() {
        return this.selector('CatchRecord.checkYourAnswers.change.trip.departurePort');
    }

    get changeReturnPortButton() {
        return this.selector('CatchRecord.checkYourAnswers.change.trip.returnPort');
    }

    get changeStatisticalAreaButton() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.gear." AND name ENDSWITH ".statisticalArea"',
        );
    }

    get changeGearNameButton() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.gear." AND name ENDSWITH ".name" AND NOT (name CONTAINS ".speciesCaught.")',
        );
    }

    get changeMeshSizeButton() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.gear." AND name CONTAINS ".measurement." AND label BEGINSWITH "Change Mesh size"',
        );
    }

    changeGearVariableButton(varName: string) {
        return $(
            `-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.gear." AND name ENDSWITH ".variableMeasurement.${varName}"`,
        );
    }

    get changeSpeciesNameButton() {
        return $('-ios predicate string:name CONTAINS ".speciesCaught." AND name ENDSWITH ".name"');
    }

    get changeWeightAboveButton() {
        return $(
            '-ios predicate string:name CONTAINS ".speciesCaught." AND name ENDSWITH ".above"',
        );
    }

    get changeWeightBelowButton() {
        return $(
            '-ios predicate string:name CONTAINS ".speciesCaught." AND name ENDSWITH ".below"',
        );
    }

    get changeWeightDiscardedButton() {
        return $(
            '-ios predicate string:name CONTAINS ".speciesCaught." AND name ENDSWITH ".discarded"',
        );
    }

    get changeSpeciesNotLandedNameButton() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.speciesNotLanded." AND name ENDSWITH ".name"',
        );
    }

    get changeWeightKeptOnboardButton() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.speciesNotLanded." AND name ENDSWITH ".above"',
        );
    }
}

export default new CheckYourAnswersPage();
