//navbar lang imports
import NAVPL from './Languages/pl/navbar';
import NAVEN from './Languages/en/navbar';

//home lang imports
import HOMEPL from './Languages/pl/home';
import HOMEEN from './Languages/en/home';

//analyze lang imports
import ANALYZEPL from './Languages/pl/analyze'
import ANALYZEEN from './Languages/en/analyze'

//exporting to Context
export default {
    pl: {
        nav: NAVPL,
        home: HOMEPL,
        ana: ANALYZEPL
    },
    en: {
        nav: NAVEN,
        home: HOMEEN,
        ana: ANALYZEEN
    }
};