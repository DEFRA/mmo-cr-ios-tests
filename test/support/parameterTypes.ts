import { defineParameterType } from '@wdio/cucumber-framework';

defineParameterType({ name: 'vessel', regexp: /ACHILLES|HERCULES/ });

defineParameterType({ name: 'answer', regexp: /yes|no/ });

defineParameterType({ name: 'portDirection', regexp: /departure|return/ });

defineParameterType({
    name: 'weightField',
    regexp: /weight above minimum size|weight below minimum size|legally discarded weight/,
});

// Inline literal regex so the Cucumber VS Code extension can statically resolve {page} steps.
// Keep in sync with the keys in pages.ts.
defineParameterType({
    name: 'page',
    regexp: /catch location nearest areas|catch location manual entry|landing storage species|select departure port|record species weights|select return port|trip departure date|check your answers|submission success|gear measurements|submission nudge|submission saved|trip return date|landing storage|forgot password|catch location|select vessel|draft action|select gear|remove gear|add species|trip today|add port|add gear|settings|sign-in|home/,
});
