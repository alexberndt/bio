import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons'

// Register only the icons actually used; the full sets add ~1 MB to the bundle.
library.add(faGithub, faInstagram, faLinkedin)

const app = createApp(App)

app.use(store)
app.use(router)

app.component('fa', FontAwesomeIcon)

app.mount('#app')