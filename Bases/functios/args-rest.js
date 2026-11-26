"use strict";
(() => {
    const fullName = (firstName, ...restArgs) => {
        return `${firstName} ${restArgs.join(' ')}`;
    };
    const superman = fullName('clark', 'Joseph', 'Kent', 'Herrera');
    console.log(superman);
})();
