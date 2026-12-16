
using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using System;

namespace SeleniumAutomationTests
{
    public class LoginTests
    {
        private IWebDriver driver;

        [SetUp]
        public void Setup()
        {
            ChromeOptions options = new ChromeOptions();
            options.AddArgument("--headless=new");
            options.AddArgument("--no-sandbox");
            options.AddArgument("--disable-dev-shm-usage");

            driver = new ChromeDriver(options);
            driver.Navigate().GoToUrl("https://the-internet.herokuapp.com/login");
        }

        [Test]
        public void ValidLoginTest()
        {
            driver.FindElement(By.Id("username")).SendKeys("tomsmith");
            driver.FindElement(By.Id("password")).SendKeys("SuperSecretPassword!");
            driver.FindElement(By.CssSelector("button[type='submit']")).Click();

            string message = driver.FindElement(By.Id("flash")).Text;
            Assert.That(message, Does.Contain("You logged into a secure area!"));
        }

        [Test]
        public void InvalidLoginTest()
        {
            driver.FindElement(By.Id("username")).SendKeys("wronguser");
            driver.FindElement(By.Id("password")).SendKeys("wrongpassword");
            driver.FindElement(By.CssSelector("button[type='submit']")).Click();

            string message = driver.FindElement(By.Id("flash")).Text;
            Assert.That(message, Does.Contain("Your username is invalid!"));
        }

        [TearDown]
        public void Cleanup()
        {
            driver?.Quit();
            driver?.Dispose();
        }
    }
}
