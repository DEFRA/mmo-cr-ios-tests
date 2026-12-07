import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';
import { logStep, logWarn } from '../../common/logger.ts';

export class CatchLocationPage extends BaseCatchRecordPage {
    protected override pageId = 'catchLocation';

    headingForGear(gearName: string) {
        return this.staticText('CatchRecord.catchLocation.heading', {
            value: `Where was the majority of your catch caught using ${gearName}?`,
        });
    }

    get nearestAreasDescription() {
        return this.selector(
            'The statistical areas nearest to your departure port are shown below.',
        );
    }

    get selectAreaDescription() {
        return this.selector('Select the area where most of your catch was caught.');
    }

    get manualEntryHint() {
        return this.selector('If it is not listed, select Other to enter it.');
    }

    get map() {
        return this.selector('CatchRecord.catchLocation.map');
    }

    get selectedArea() {
        return this.selector('CatchRecord.catchLocation.selectedArea');
    }

    get otherButton() {
        return this.selector('CatchRecord.catchLocation.otherButton');
    }

    get validationError() {
        return this.selector('CatchRecord.catchLocation.error');
    }

    mapPin(area: string) {
        return $(
            `//XCUIElementTypeOther[@name="Map pin"][following-sibling::*[1][@value="${area}"]]`,
        );
    }

    get firstAreaLabel() {
        return $('(//XCUIElementTypeOther[@name="Map pin"]/following-sibling::*[1])[1]');
    }

    get mapPins() {
        return $$('//XCUIElementTypeOther[@name="Map pin"]');
    }

    async visibleAreaCount() {
        await this.map.waitForDisplayed({ timeout: 10000 });
        const pins = await this.mapPins.getElements();
        return pins.length;
    }

    private async pinchMap(scale: number, velocity: number) {
        await this.map.waitForDisplayed({ timeout: 10000 });
        await browser.execute('mobile: pinch', {
            elementId: await this.map.elementId,
            scale,
            velocity,
        });
    }

    async zoomOut() {
        logStep('zoomOut');
        await this.pinchMap(0.5, -1);
    }

    async zoomIn() {
        logStep('zoomIn');
        await this.pinchMap(2, 1);
    }

    async selectArea(area: string) {
        logStep(`selectArea with area code: ${area}`);
        const pin = this.mapPin(area);
        await pin.waitForDisplayed({ timeout: 10000 });
        await pin.click();
    }

    async openManualEntry() {
        logStep('openManualEntry');
        await this.scrollToElement(this.otherButton);
        await this.otherButton.click();
    }

    async selectFirstArea() {
        logStep('selectFirstArea');
        await this.firstAreaLabel.waitForDisplayed({ timeout: 10000 });
        await this.firstAreaLabel.click();
    }

    async selectRandomLocation() {
        logStep('selectRandomLocation');
        await this.map.waitForDisplayed({ timeout: 10000 });

        const size = await this.map.getSize();
        const location = await this.map.getLocation();

        for (let attempt = 0; attempt < 5; attempt++) {
            const x = Math.floor(size.width * (0.2 + Math.random() * 0.6)) + location.x;
            const y = Math.floor(size.height * (0.2 + Math.random() * 0.6)) + location.y;

            await browser.performActions([
                {
                    type: 'pointer',
                    id: 'catch-location-map-tap',
                    parameters: { pointerType: 'touch' },
                    actions: [
                        { type: 'pointerMove', duration: 0, x, y },
                        { type: 'pointerDown', button: 0 },
                        { type: 'pointerUp', button: 0 },
                    ],
                },
            ]);

            try {
                await this.selectedArea.waitForDisplayed({ timeout: 2000 });
                return;
            } catch {
                logWarn('CatchLocationPage: retry selectRandomLocation');
            }
        }

        throw new Error('Could not select a random catch location.');
    }
}

export default new CatchLocationPage();
