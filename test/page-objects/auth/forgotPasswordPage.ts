import { BasePage } from '../base/basePage.ts';
import { logStep } from '../../common/logger.ts';

export class ForgotPasswordPage extends BasePage {
    get heading() {
        return this.selector('PasswordReset.heading');
    }

    get guidance() {
        return this.selector('PasswordReset.guidance');
    }

    get emailField() {
        return this.textField('PasswordReset.emailField');
    }

    get emailError() {
        return this.selector('PasswordReset.emailError');
    }

    get sendCodeButton() {
        return this.selector('PasswordReset.sendCodeButton');
    }

    get backButton() {
        return this.selector('ViewHeader.backButton');
    }

    async enterEmail(email: string) {
        logStep('enterEmail on forgot password');
        await this.emailField.setValue(email);
    }

    async tapSendCode() {
        logStep('tapSendCode');
        await this.sendCodeButton.click();
    }

    async tapBack() {
        logStep('tapBack');
        await this.backButton.click();
    }
}

export default new ForgotPasswordPage();
