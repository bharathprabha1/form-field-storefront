const {defineConfig,devices}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'./tests',fullyParallel:true,reporter:'list',timeout:30000,
  use:{baseURL:process.env.TEST_URL||'http://127.0.0.1:8080',trace:'retain-on-failure'},
  webServer:process.env.TEST_URL?undefined:{command:'python -m http.server 8080 --directory dist',url:'http://127.0.0.1:8080',reuseExistingServer:!process.env.CI},
  projects:[
    {name:'chromium',use:{...devices['Desktop Chrome'],launchOptions:process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']}:undefined}},
    {name:'firefox',use:{...devices['Desktop Firefox']}},
    {name:'webkit',use:{...devices['Desktop Safari']}},
    ...(process.env.EDGE_TEST==='1'?[{name:'edge',use:{...devices['Desktop Edge'],channel:'msedge'}}]:[])
  ]
});
