import { BasePage } from '../base/basePage.ts';
import { logStep } from '../../common/logger.ts';

export class SettingsPage extends BasePage {
    get heading() {
        return this.selector('Your settings');
    }

    get analyticsHeading() {
        return this.selector('Optional analytics data');
    }

    get analyticsDescription() {
        return this.selector(
            'We use this to improve the experience and stability of the app. Read more about how we use your data in our privacy notice.',
        );
    }

    get analyticsToggle() {
        return $(
            '//XCUIElementTypeSwitch[@name="Settings.analyticsToggle" and @accessible="true"]',
        );
    }

    get howWeUseDataButton() {
        return this.selector('How we use your data');
    }

    get myAccountLink() {
        return this.selector('Settings.link.myAccount');
    }

    get privacyNoticeLink() {
        return this.selector('Settings.link.privacyNotice');
    }

    get supportInformationLink() {
        return this.selector('Settings.link.supportInformation');
    }

    get signOutLink() {
        return this.selector('Settings.link.signOut');
    }

    get gearUsedLabel() {
        return this.selector('Gear used');
    }

    get changeGearUsedButton() {
        return this.selector('Settings.gearUsed.change');
    }

    get gearUsedNotRecordedText() {
        return this.selector('Not yet recorded');
    }

    gearUsedValue(value: string) {
        return this.selector(value);
    }

    async toggleAnalytics() {
        logStep('toggleAnalytics');
        await this.scrollToElement(this.analyticsToggle);
        await this.analyticsToggle.click();
    }

    async openHowWeUseData() {
        logStep('openHowWeUseData');
        await this.scrollToElement(this.howWeUseDataButton);
        await this.howWeUseDataButton.click();
    }

    async openMyAccount() {
        logStep('openMyAccount');
        await this.scrollToElement(this.myAccountLink);
        await this.myAccountLink.click();
    }

    async openPrivacyNotice() {
        logStep('openPrivacyNotice');
        await this.scrollToElement(this.privacyNoticeLink);
        await this.privacyNoticeLink.click();
    }

    async openSupportInformation() {
        logStep('openSupportInformation');
        await this.scrollToElement(this.supportInformationLink);
        await this.supportInformationLink.click();
    }

    async signOut() {
        logStep('signOut');
        await this.scrollToElement(this.signOutLink);
        await this.signOutLink.click();
    }

    async changeGearUsed() {
        logStep('changeGearUsed');
        await this.scrollToElement(this.changeGearUsedButton);
        await this.changeGearUsedButton.click();
    }
}

export default new SettingsPage();
