// utils/custom-helpers.ts - WebdriverIO Custom Helper Registration

import CustomHelper from './helpers';

/**
 * WebdriverIO Custom Helper Registration
 * File này được WebdriverIO tự động load và inject vào global scope
 */

// Register Custom Helper vào global scope
declare global {
    var CustomHelper: any;
}

// Inject Custom Helper vào global scope
global.CustomHelper = CustomHelper;

// Export để có thể import trong tests
export default CustomHelper;
