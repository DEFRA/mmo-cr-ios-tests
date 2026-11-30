import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep } from '../../common/logger.ts';

export class CheckYourAnswersPage extends BaseCatchRecordPage {
    protected override pageId = 'checkYourAnswers';

    get tripSection() {
        return $('~CatchRecord.checkYourAnswers.section.trip');
    }

    get gearSection() {
        return $(
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.section.gear."',
        );
    }

    get speciesCaughtSection() {
        return $('-ios predicate string:name == "Species"');
    }

    answerValue(value: string) {
        return this.selector(value);
    }

    weightValue(value: string) {
        return this.selector(`${value} kg`);
    }

    get weightAboveLabel() {
        return $('~Weight above minimum size retained');
    }

    get weightBelowLabel() {
        return $('~Weight below minimum size retained');
    }

    get weightDiscardedLabel() {
        return $('~Weight legally discarded');
    }

    get declarationNotice() {
        return $('~CatchRecord.checkYourAnswers.declaration.notice');
    }

    get declarationStatement() {
        return $("~By submitting your catch record, you're confirming");
    }

    get landedWeightAccuracyText() {
        return $('~The weight of fish you have landed is accurate');
    }

    get permittedToleranceText() {
        return $('~This is within permitted tolerance levels');
    }

    get inaccurateRecordingActionText() {
        return $('~Fishing authorities may take action in respect of inaccurate catch recording');
    }

    get acceptAndSubmitButton() {
        return $('~CatchRecord.checkYourAnswers.accept');
    }

    async acceptAndSubmit() {
        logStep('acceptAndSubmit');
        await this.scrollToElement(this.acceptAndSubmitButton);
        await this.acceptAndSubmitButton.click();
    }

    get changeTripVesselButton() {
        return $('~CatchRecord.checkYourAnswers.change.trip.vessel');
    }

    get changeDeparturePortButton() {
        return $('~CatchRecord.checkYourAnswers.change.trip.departurePort');
    }

    get changeReturnPortButton() {
        return $('~CatchRecord.checkYourAnswers.change.trip.returnPort');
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
            '-ios predicate string:name BEGINSWITH "CatchRecord.checkYourAnswers.change.gear." AND name ENDSWITH ".measurement.meshSize"',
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
    async tapChangeButton(button: ReturnType<typeof $>, answerName: string) {
        logStep(`change ${answerName}`);
        await this.scrollToElement(button);
        await button.click();
    }
}

export default new CheckYourAnswersPage();
