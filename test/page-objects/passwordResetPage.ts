import { BasePage } from './basePage.ts';
import { logStep } from '../common/logger.ts';

export class PasswordResetPage extends BasePage {
    get heading() {
        return $('~PasswordReset.heading');
    }

    get guidance() {
        return $('~PasswordReset.guidance');
    }

    get emailField() {
        return $('//XCUIElementTypeTextField[@name="PasswordReset.emailField"]');
    }

    get emailError() {
        return $('~PasswordReset.emailError');
    }

    get sendCodeButton() {
        return $('~PasswordReset.sendCodeButton');
    }

    get enterCodeHeading() {
        return $('~PasswordReset.enterCode.heading');
    }

    get enterCodeGuidance() {
        return $('~PasswordReset.enterCode.guidance');
    }

    get codeField() {
        return $('//XCUIElementTypeTextField[@name="PasswordReset.codeField"]');
    }

    get codeError() {
        return $('~PasswordReset.codeError');
    }

    get incorrectCodeError() {
        return $('~PasswordReset.enterCode.formError');
    }

    get continueButton() {
        return $('~PasswordReset.continueButton');
    }

    get sendNewCodeButton() {
        return $('~PasswordReset.sendNewCodeButton');
    }

    async enterEmail(email: string) {
        logStep('enterResetEmail with email: ' + email.substring(0, 3) + '***');
        await this.emailField.setValue(email);
    }

    async tapSendCode() {
        logStep('tapSendCode');
        await this.sendCodeButton.click();
    }

    async requestResetCode(email: string) {
        logStep('requestResetCode');
        await this.enterEmail(email);
        await this.tapSendCode();
        await this.enterCodeHeading.waitForDisplayed({ timeout: 20000 });
    }

    async enterCode(code: string) {
        logStep('enterResetCode');
        await this.codeField.setValue(code);
    }

    async tapContinue() {
        logStep('tapResetCodeContinue');
        await this.continueButton.click();
    }

    async tapSendNewCode() {
        logStep('tapSendNewCode');
        await this.sendNewCodeButton.click();
        await this.heading.waitForDisplayed({ timeout: 10000 });
    }
}

export default new PasswordResetPage();
