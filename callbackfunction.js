// /C:/Dev/React/JavascriptConcept/index.js

/**
 * Simple wrapper for setTimeout that accepts a callback and delay.
 * Returns the timeout id so it can be cleared if needed.
 *
 * @param {Function} callback - function to run after delay
 * @param {number} ms - delay in milliseconds
 * @returns {number} timeout id
 */
function runAfterDelay(callback, ms) {
    if (typeof callback !== 'function') {
        throw new TypeError('callback must be a function');
    }
    return setTimeout(callback, ms);
}

// Example usage:
const id = runAfterDelay(() => {
    console.log('This runs after 1 second');
}, 5000);

// If you need to cancel:
// clearTimeout(id);