import {defineConfig} from 'playwright/test';

export default defineConfig({
    use: {
        baseURL: 'https://www.google.com',
        viewport: {width: 1280, height: 720},
    },
    testDir: 'test/e2e',
    timeout: 30 * 1000,
    expect: {
        timeout: 5000
    },
    reporter: 'html',
    projects:[
        {
            name: 'chromium',
            use: { ...devices['ipad-mini'] },
    

        }
    ]
    
});
