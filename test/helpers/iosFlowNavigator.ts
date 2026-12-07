import { logStep } from '../common/logger.ts';
import AddGearPage from '../page-objects/gear/addGearPage.ts';
import AddPortPage from '../page-objects/port/addPortPage.ts';
import AddSpeciesPage from '../page-objects/species/addSpeciesPage.ts';
import CatchLocationPage from '../page-objects/catchLocation/catchLocationPage.ts';
import CheckYourAnswersPage from '../page-objects/submission/checkYourAnswersPage.ts';
import ConfirmSamePortPage from '../page-objects/port/confirmSamePortPage.ts';
import GearMeasurementsPage from '../page-objects/gear/gearMeasurementsPage.ts';
import HomePage from '../page-objects/home/homePage.ts';
import LandingStoragePage from '../page-objects/species/landingStoragePage.ts';
import LandingStorageSpeciesPage from '../page-objects/species/landingStorageSpeciesPage.ts';
import RecordSpeciesWeightsPage from '../page-objects/species/recordSpeciesWeightsPage.ts';
import SelectGearPage from '../page-objects/gear/selectGearPage.ts';
import SelectPortDeparturePage from '../page-objects/port/selectPortDeparturePage.ts';
import type { SelectPortPage } from '../page-objects/port/selectPortPage.ts';
import SelectPortReturnPage from '../page-objects/port/selectPortReturnPage.ts';
import SelectVesselPage from '../page-objects/tripDetails/selectVesselPage.ts';
import SignInPage from '../page-objects/auth/signInPage.ts';
import TripDateDeparturePage from '../page-objects/tripDetails/tripDateDeparturePage.ts';
import TripTodayPage from '../page-objects/tripDetails/tripTodayPage.ts';
import { getIosTestCredentials } from './testCredentials.ts';

export interface CatchRecordJourneyData {
    vessel: 'ACHILLES' | 'HERCULES';
    port: string;
    gear: string;
    meshSize: string;
    gearVariables: Record<string, string>;
    catchArea: string;
    species: string;
    weight: string;
    landingStorage: 'yes' | 'no';
}

export class IosFlowNavigator {
    async signIn() {
        logStep('signIn');
        await SignInPage.openApp();
        const { email, password } = getIosTestCredentials();
        await SignInPage.signIn(email, password);
    }

    async openCreateRecord() {
        logStep('openCreateRecord');
        await HomePage.scrollToElement(HomePage.createRecordButton);
        await HomePage.clickCreateRecordButton();
    }
    async selectVessel(vessel: 'ACHILLES' | 'HERCULES') {
        logStep(`selectVessel vessel=${vessel}`);
        await SelectVesselPage.selectVessel(vessel);
        await TripTodayPage.questionHeading.waitForDisplayed();
    }

    private async waitForAnyHeading(
        headings: ReturnType<typeof $>[],
        timeoutMsg: string,
    ): Promise<void> {
        await driver.waitUntil(
            async () => {
                for (const heading of headings) {
                    if (await heading.isDisplayed()) {
                        return true;
                    }
                }
                return false;
            },
            { timeoutMsg },
        );
    }

    async selectTripToday(tripToday: 'yes' | 'no') {
        logStep(`selectTripToday tripToday=${tripToday}`);
        await TripTodayPage.selectYesNo(tripToday);
        if (tripToday === 'no') {
            await TripDateDeparturePage.heading.waitForDisplayed();
            return;
        }
        await this.waitForAnyHeading(
            [AddPortPage.heading, SelectPortDeparturePage.heading],
            'Neither AddPortPage nor SelectPortDeparturePage appeared.',
        );
    }

    async addPort(portName: string) {
        logStep(`addPort portName=${portName}`);
        await AddPortPage.selectFromSearch(portName);
        await AddPortPage.continueToNextStep();
    }

    async confirmSamePort(portName: string, option: 'yes' | 'no') {
        logStep(`confirmSamePort option=${option}`);
        await expect(ConfirmSamePortPage.headingForPort(portName)).toBeDisplayed();
        await ConfirmSamePortPage.selectYesNo(option);
        if (option === 'no') {
            await SelectPortDeparturePage.heading.waitForDisplayed();
            return;
        }
        await this.waitForAnyHeading(
            [AddGearPage.heading, SelectGearPage.heading],
            'Neither AddGearPage nor SelectGearPage appeared.',
        );
    }

    async setSamePort(portName: string) {
        logStep(`setSamePort portName=${portName}`);
        if (await AddPortPage.heading.isDisplayed()) {
            await this.addPort(portName);
            await this.confirmSamePort(portName, 'yes');
            return;
        }
        await SelectPortDeparturePage.heading.waitForDisplayed();
        await this.selectDeparturePort(portName);
        await SelectPortReturnPage.heading.waitForDisplayed();
        await this.selectReturnPort(portName);
        await this.waitForAnyHeading(
            [AddGearPage.heading, SelectGearPage.heading],
            'Neither AddGearPage nor SelectGearPage appeared.',
        );
    }

    private async selectOrAddPort(page: SelectPortPage, portName: string) {
        if (!(await page.findPortOption(portName))) {
            await page.addAnotherPort();
            await AddPortPage.heading.waitForDisplayed();
            await this.addPort(portName);
            await page.heading.waitForDisplayed();
        }
        await page.selectPort(portName);
        await page.continueToNextStep();
    }

    async selectDeparturePort(portName: string) {
        logStep(`selectDeparturePort portName=${portName}`);
        await this.selectOrAddPort(SelectPortDeparturePage, portName);
    }

    async selectReturnPort(portName: string) {
        logStep(`selectReturnPort portName=${portName}`);
        await this.selectOrAddPort(SelectPortReturnPage, portName);
    }
    async addGearWithMeshSize(gearName: string, meshSize: string) {
        logStep(`addGearWithMeshSize gearName=${gearName} meshSize=${meshSize}`);
        if (await SelectGearPage.heading.isDisplayed()) {
            const existingGear = SelectGearPage.gearLabel(gearName);
            if (await existingGear.isExisting()) {
                return;
            }
            await SelectGearPage.addAnotherGear();
            await AddGearPage.heading.waitForDisplayed();
        }
        await this.addGear(gearName);
        await this.enterGearMeasurements(meshSize);
    }

    async addGear(gearName: string) {
        logStep(`addGear gearName=${gearName}`);
        await AddGearPage.selectFromSearch(gearName);
        await AddGearPage.continueToNextStep();
    }

    async enterGearMeasurements(meshSize: string) {
        logStep(`enterGearMeasurements meshSize=${meshSize}`);
        await GearMeasurementsPage.enterMeshSize(meshSize);
        await GearMeasurementsPage.continueToNextStep();
    }

    async selectGearDetails(gearCode: string, variables: Record<string, string>) {
        logStep(`selectGearDetails gearCode=${gearCode}`);
        const option =
            (await SelectGearPage.findGearOption(gearCode)) ?? SelectGearPage.gearOption(gearCode);
        await SelectGearPage.scrollToElementIfExisting(option);
        const isAlreadySelected =
            (await option.isSelected()) || (await option.getAttribute('value')) === '1';
        if (!isAlreadySelected) {
            await option.click();
        }
        for (const [varName, varValue] of Object.entries(variables)) {
            if (await SelectGearPage.gearVariableField(gearCode, varName).isExisting()) {
                await SelectGearPage.enterGearVariable(gearCode, varName, varValue);
            }
        }
        await SelectGearPage.continueToNextStep();
    }

    async completeCatchLocation(area: string) {
        logStep(`completeCatchLocation area=${area}`);
        await CatchLocationPage.selectArea(area);
        await this.waitForAnyHeading(
            [AddSpeciesPage.heading, RecordSpeciesWeightsPage.heading],
            'Neither AddSpeciesPage nor RecordSpeciesWeightsPage appeared.',
        );
    }

    async addSpecies(species: string) {
        logStep(`addSpecies species=${species}`);
        if (await RecordSpeciesWeightsPage.heading.isDisplayed()) {
            if (await RecordSpeciesWeightsPage.speciesOption(species).isExisting()) {
                return;
            }
            await RecordSpeciesWeightsPage.addSpecies();
            await AddSpeciesPage.heading.waitForDisplayed();
        }
        await AddSpeciesPage.selectFromSearch(species);
        await AddSpeciesPage.continueToNextStep();
    }

    async enterSpeciesWeights(species: string, weight: string) {
        logStep(`enterSpeciesWeights weight=${weight}`);
        await RecordSpeciesWeightsPage.enterWeight(species, weight);
        await RecordSpeciesWeightsPage.continueToNextStep();
    }

    async completeLandingStorage(option: 'yes' | 'no', species?: string, weight?: string) {
        logStep(`completeLandingStorage option=${option}`);
        await LandingStoragePage.selectYesNo(option);
        await LandingStoragePage.continueToNextStep();
        if (option === 'yes' && species && weight) {
            await LandingStorageSpeciesPage.heading.waitForDisplayed();
            await LandingStorageSpeciesPage.enterWeight(species, weight);
            await LandingStorageSpeciesPage.continueToNextStep();
        }
        await CheckYourAnswersPage.heading.waitForDisplayed();
    }
}

export default new IosFlowNavigator();
