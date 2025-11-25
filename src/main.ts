import { createApp } from 'vue';
import App from './App.vue';
import BootstrapVue3 from "bootstrap-vue-3";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue-3/dist/bootstrap-vue-3.css";

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faFilePdf  } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faFacebook, } from "@fortawesome/free-brands-svg-icons";

library.add(faGithub, faLinkedin, faFacebook, faFilePdf );
 
const app = createApp(App);
app.component("font-awesome-icon", FontAwesomeIcon);
app.use(BootstrapVue3);
app.mount("#app");