const {
  Given,
  When,
  Then,
  Before,
  After,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('playwright')

setDefaultTimeout(60 * 1000)

let browser, page

Before(async () => {
  browser = await chromium.launch({ headless: false })
  const context = await browser.newContext()
  page = await context.newPage()
})

After(async () => {
  await browser.close()
})

const assert = require('assert');

Given('I open Google', async function () {
  await page.goto('https://www.google.com')
  await page.waitForSelector('textarea#APjFqb')
})

When('I search for {string}', async function (searchTerm) {
  await page.fill('textarea#APjFqb', searchTerm)
  await page.keyboard.press('Enter')
  await page.waitForSelector('div#search')
  const pagetitle = await page.title();
  console.log('title of the page', pagetitle);
  assert(pagetitle.includes(searchTerm));
  console.log('Title assertion verified')


})

Then('I should see results for {string}', async function (searchTerm) {
  const content = await page.textContent('div#search')
  if (!content.toLowerCase().includes(searchTerm.toLowerCase())) {
    throw new Error(`Expected results to contain "${searchTerm}"`)
  }
})
