var Service = require('node-windows').Service;

// Create a new service object
var svc = new Service({
  name:'Api App Service',
  description: 'Api App Service',
  script: 'C:\\apppr\\appprdecorbackend\\appService.js',
  nodeOptions: [
    '--harmony',
    '--max_old_space_size=4096'
  ]
  //, workingDirectory: '...'
  //, allowServiceLogon: true
});

// Listen for the "install" event, which indicates the
// process is available as a service.
svc.on('uninstall',function(){
  console.log("Desinstalacao concluida");
});

svc.uninstall();