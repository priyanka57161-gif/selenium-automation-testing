
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Login Automation Tests", function () {
    this.timeout(30000);

    let driver;

    beforeEach(async function () {
        const options = new chrome.Options();

        options.set("goog:chromeOptions", {
            binary: "/usr/bin/google-chrome",
            args: [
                "--headless=new",
                "--no-sandbox",
                "--disable-dev-shm-usage"
            ]
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
            driver = null;
        }
    });

    it("should login successfully with valid credentials", async function () {
        await driver.get("https://the-internet.herokuapp.com/login");

        await driver.findElement(By.id("username")).sendKeys("tomsmith");
        await driver.findElement(By.id("password")).sendKeys("SuperSecretPassword!");
        await driver.findElement(By.css("button[type='submit']")).click();

        await driver.wait(until.urlContains("/secure"), 10000);

        const pageText = await driver.findElement(By.tagName("body")).getText();

        assert.ok(pageText.includes("You logged into a secure area!"));
    });

    it("should show error for invalid credentials", async function () {
        await driver.get("https://the-internet.herokuapp.com/login");

        await driver.findElement(By.id("username")).sendKeys("wronguser");
        await driver.findElement(By.id("password")).sendKeys("wrongpassword");
        await driver.findElement(By.css("button[type='submit']")).click();

        await driver.wait(async () => {
            const text = await driver.executeScript(
                "return document.body.innerText"
            );
            return text.includes("Your username is invalid!");
        }, 10000);

        const pageText = await driver.executeScript(
            "return document.body.innerText"
        );

        assert.ok(pageText.includes("Your username is invalid!"));
    });
});
