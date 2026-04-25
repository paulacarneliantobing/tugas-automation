const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Test SauceDemo', function () {
  this.timeout(40000);

  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com/');
  });

  it('Login Sukses', async function () {
    await driver.wait(until.elementLocated(By.id('user-name')), 10000);

    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('inventory'), 10000);

    let url = await driver.getCurrentUrl();
    assert.strictEqual(url.includes('inventory'), true);
  });

  it('Sort Produk A-Z', async function () {
    let dropdown = await driver.wait(
      until.elementLocated(By.className('product_sort_container')),
      10000
    );

    await dropdown.sendKeys('Name (A to Z)');
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });
});