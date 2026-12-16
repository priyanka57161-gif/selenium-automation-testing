
const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function testBrowser() {
    const options = new chrome.Options();

    options.set("goog:chromeOptions", {
        binary: "/usr/bin/google-chrome",
        args: [
            "--headless=new",
            "--no-sandbox",
            "--disable-dev-shm-usage"
        ]
    });

    const driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    try {
        await driver.get("https://www.google.com");

        console.log("Page Title:", await driver.getTitle());
        console.log("Selenium Browser Test Passed");

    } catch (error) {
        console.error("Test Failed:", error);
        process.exitCode = 1;
    } finally {
        await driver.quit();
    }
}

testBrowser();
