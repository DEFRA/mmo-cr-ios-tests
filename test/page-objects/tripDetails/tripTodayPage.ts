import { BaseCatchRecordPage } from '../base/baseCatchRecordPage.ts';

export class TripTodayPage extends BaseCatchRecordPage {
    protected override pageId = 'tripToday';

    get questionHeading() {
        return this.selector('Did your trip start and finish today?');
    }
}

export default new TripTodayPage();
