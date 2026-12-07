import type { BasePage } from '../page-objects/base/basePage.ts';
import AddGearPage from '../page-objects/gear/addGearPage.ts';
import AddPortPage from '../page-objects/port/addPortPage.ts';
import AddSpeciesPage from '../page-objects/species/addSpeciesPage.ts';
import CatchLocationManualEntryPage from '../page-objects/catchLocation/catchLocationManualEntryPage.ts';
import CatchLocationNearestAreasPage from '../page-objects/catchLocation/catchLocationNearestAreasPage.ts';
import CatchLocationPage from '../page-objects/catchLocation/catchLocationPage.ts';
import CheckYourAnswersPage from '../page-objects/submission/checkYourAnswersPage.ts';
import DataPreparationPage from '../page-objects/auth/dataPreparationPage.ts';
import ForgotPasswordPage from '../page-objects/auth/forgotPasswordPage.ts';
import GearMeasurementsPage from '../page-objects/gear/gearMeasurementsPage.ts';
import HomePage from '../page-objects/home/homePage.ts';
import LandingStoragePage from '../page-objects/species/landingStoragePage.ts';
import LandingStorageSpeciesPage from '../page-objects/species/landingStorageSpeciesPage.ts';
import NewCatchRecordPage from '../page-objects/home/newCatchRecordPage.ts';
import RecordSpeciesWeightsPage from '../page-objects/species/recordSpeciesWeightsPage.ts';
import RemoveGearPage from '../page-objects/gear/removeGearPage.ts';
import SelectGearPage from '../page-objects/gear/selectGearPage.ts';
import SelectPortDeparturePage from '../page-objects/port/selectPortDeparturePage.ts';
import SelectPortReturnPage from '../page-objects/port/selectPortReturnPage.ts';
import SelectVesselPage from '../page-objects/tripDetails/selectVesselPage.ts';
import SettingsPage from '../page-objects/settings/settingsPage.ts';
import SignInPage from '../page-objects/auth/signInPage.ts';
import SubmissionNudgePage from '../page-objects/tripDetails/submissionNudgePage.ts';
import SubmissionSavedPage from '../page-objects/submission/submissionSavedPage.ts';
import SubmissionSuccessPage from '../page-objects/submission/submissionSuccessPage.ts';
import TripDateDeparturePage from '../page-objects/tripDetails/tripDateDeparturePage.ts';
import TripDateReturnPage from '../page-objects/tripDetails/tripDateReturnPage.ts';
import TripTodayPage from '../page-objects/tripDetails/tripTodayPage.ts';

type Element = ReturnType<typeof $>;

export interface PageDefinition {
    page: BasePage;
    heading: () => Element;
    validationError?: () => Element;
    scrollToHeading?: boolean;
}

// Keys are the page names used in feature files, e.g. "Then I should be on the add gear page".
const pages = {
    'sign-in': { page: SignInPage, heading: () => SignInPage.heading },
    'forgot password': {
        page: ForgotPasswordPage,
        heading: () => ForgotPasswordPage.heading,
    },
    'data preparation': {
        page: DataPreparationPage,
        heading: () => DataPreparationPage.heading,
    },
    home: {
        page: HomePage,
        heading: () => HomePage.catchRecordsHeading,
        scrollToHeading: true,
    },
    'draft action': {
        page: NewCatchRecordPage,
        heading: () => NewCatchRecordPage.heading,
    },
    'select vessel': {
        page: SelectVesselPage,
        heading: () => SelectVesselPage.selectVesselHeading,
    },
    'trip today': { page: TripTodayPage, heading: () => TripTodayPage.questionHeading },
    'trip departure date': {
        page: TripDateDeparturePage,
        heading: () => TripDateDeparturePage.heading,
        validationError: () => TripDateDeparturePage.validationError,
    },
    'trip return date': {
        page: TripDateReturnPage,
        heading: () => TripDateReturnPage.heading,
        validationError: () => TripDateReturnPage.validationError,
    },
    'submission nudge': { page: SubmissionNudgePage, heading: () => SubmissionNudgePage.heading },
    'add port': {
        page: AddPortPage,
        heading: () => AddPortPage.heading,
        validationError: () => AddPortPage.validationError,
    },
    'select departure port': {
        page: SelectPortDeparturePage,
        heading: () => SelectPortDeparturePage.heading,
        validationError: () => SelectPortDeparturePage.validationError,
    },
    'select return port': {
        page: SelectPortReturnPage,
        heading: () => SelectPortReturnPage.heading,
        validationError: () => SelectPortReturnPage.validationError,
    },
    'add gear': {
        page: AddGearPage,
        heading: () => AddGearPage.heading,
        validationError: () => AddGearPage.validationError,
    },
    'gear measurements': {
        page: GearMeasurementsPage,
        heading: () => GearMeasurementsPage.heading,
    },
    'select gear': { page: SelectGearPage, heading: () => SelectGearPage.heading },
    'remove gear': { page: RemoveGearPage, heading: () => RemoveGearPage.heading },
    'catch location': {
        page: CatchLocationPage,
        heading: () => CatchLocationPage.heading,
        validationError: () => CatchLocationPage.validationError,
        scrollToHeading: true,
    },
    'catch location nearest areas': {
        page: CatchLocationNearestAreasPage,
        heading: () => CatchLocationNearestAreasPage.heading,
        scrollToHeading: true,
    },
    'catch location manual entry': {
        page: CatchLocationManualEntryPage,
        heading: () => CatchLocationManualEntryPage.heading,
        validationError: () => CatchLocationManualEntryPage.validationError,
    },
    'add species': { page: AddSpeciesPage, heading: () => AddSpeciesPage.heading },
    'record species weights': {
        page: RecordSpeciesWeightsPage,
        heading: () => RecordSpeciesWeightsPage.heading,
        validationError: () => RecordSpeciesWeightsPage.validationError,
        scrollToHeading: true,
    },
    'landing storage': { page: LandingStoragePage, heading: () => LandingStoragePage.heading },
    'landing storage species': {
        page: LandingStorageSpeciesPage,
        heading: () => LandingStorageSpeciesPage.heading,
    },
    'check your answers': {
        page: CheckYourAnswersPage,
        heading: () => CheckYourAnswersPage.heading,
    },
    'submission saved': {
        page: SubmissionSavedPage,
        heading: () => SubmissionSavedPage.heading,
    },
    'submission success': {
        page: SubmissionSuccessPage,
        heading: () => SubmissionSuccessPage.submissionMessage,
    },
    settings: {
        page: SettingsPage,
        heading: () => SettingsPage.heading,
        scrollToHeading: true,
    },
} satisfies Record<string, PageDefinition>;

export type PageName = keyof typeof pages;

export const pageNames = Object.keys(pages) as PageName[];

export function getPage(name: PageName): PageDefinition {
    return pages[name];
}
