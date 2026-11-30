import { logStep } from '../common/logger.ts';
import SignInPage from '../page-objects/auth/signInPage.ts';
import AddGearPage from '../page-objects/gear/addGearPage.ts';
import GearMeasurementsPage from '../page-objects/gear/gearMeasurementsPage.ts';
import SelectGearPage from '../page-objects/gear/selectGearPage.ts';
import HomePage from '../page-objects/home/homePage.ts';
import CatchLocationPage from '../page-objects/location/catchLocationPage.ts';
import AddPortPage from '../page-objects/port/addPortPage.ts';
import ConfirmSamePortPage from '../page-objects/port/confirmSamePortPage.ts';
import SelectPortDeparturePage from '../page-objects/port/selectPortDeparturePage.ts';
import SelectPortReturnPage from '../page-objects/port/selectPortReturnPage.ts';
import AddSpeciesPage from '../page-objects/species/addSpeciesPage.ts';
import RecordSpeciesWeightsPage from '../page-objects/species/recordSpeciesWeightsPage.ts';
import SelectVesselPage from '../page-objects/trip/selectVesselPage.ts';
import TripTodayPage from '../page-objects/trip/tripTodayPage.ts';
import { getIosTestCredentials } from './testCredentials.ts';

export class IosFlowNavigator {
    async signIn() {
        logStep('signIn');
        await SignInPage.openApp();
        const { email, password } = getIosTestCredentials();
        await SignInPage.signIn(email, password);
    }

    async openCreateRecord() {
        logStep('openCreateRecord');
        await HomePage.clickCreateRecordButton();
    }
    async selectVessel(vessel: 'ACHILLES' | 'HERCULES') {
        logStep(`selectVessel vessel=${vessel}`);
        await SelectVesselPage.selectVessel(vessel);
    }

    async selectTripToday(tripToday: 'yes' | 'no') {
        logStep(`selectTripToday tripToday=${tripToday}`);
        await TripTodayPage.selectTripToday(tripToday);
    }

    async addPort(portName: string) {
        logStep(`addPort portName=${portName}`);
        await AddPortPage.selectPort(portName);
        await AddPortPage.continueToNextStep();
    }

    async confirmSamePort(portName: string, option: 'yes' | 'no') {
        logStep(`confirmSamePort option=${option}`);
        await expect(ConfirmSamePortPage.headingForPort(portName)).toBeDisplayed();
        await ConfirmSamePortPage.selectSamePort(option);
    }

    async selectDeparturePort(portName: string) {
        logStep(`selectDeparturePort portName=${portName}`);
        await SelectPortDeparturePage.portOption(portName).click();
        await SelectPortDeparturePage.continueToNextStep();
    }

    async selectReturnPort(portName: string) {
        logStep(`selectReturnPort portName=${portName}`);
        await SelectPortReturnPage.portOption(portName).click();
        await SelectPortReturnPage.continueToNextStep();
    }
    async addGear(gearName: string) {
        logStep(`addGear gearName=${gearName}`);
        await AddGearPage.selectGear(gearName);
        await AddGearPage.continueToNextStep();
    }

    async enterGearMeasurements(meshSize: string) {
        logStep(`enterGearMeasurements meshSize=${meshSize}`);
        await GearMeasurementsPage.enterMeshSize(meshSize);
        await GearMeasurementsPage.continueToNextStep();
    }

    async selectGearDetails(gearCode: string, variables: Record<string, string>) {
        logStep(`selectGearDetails gearCode=${gearCode}`);
        await SelectGearPage.selectGear(gearCode);
        for (const [varName, varValue] of Object.entries(variables)) {
            await SelectGearPage.enterGearVariable(gearCode, varName, varValue);
        }
        await SelectGearPage.continueToNextStep();
    }

    async completeCatchLocation(area: string) {
        logStep(`completeCatchLocation area=${area}`);
        await CatchLocationPage.selectArea(area);
        await CatchLocationPage.continueToNextStep();
    }
    async addSpecies(species: string) {
        logStep(`addSpecies species=${species}`);
        await AddSpeciesPage.selectSpecies(species);
        await AddSpeciesPage.continueToNextStep();
    }

    async enterSpeciesWeights(species: string, weight: string) {
        logStep(`enterSpeciesWeights species=${species} weight=${weight}`);
        await RecordSpeciesWeightsPage.enterWeight(species, weight);
        await RecordSpeciesWeightsPage.continueToNextStep();
    }
}

export default new IosFlowNavigator();
