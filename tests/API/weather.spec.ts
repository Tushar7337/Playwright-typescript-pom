import { expect, test } from '@playwright/test';

test('Mock weather API response', async ({ page }) => {
  const weatherData = {
    cloudCeiling: null,
    cloudCover: 30,
    cloudCoverPhrase: 'Snowfall',
    dayOfWeek: 'Saturday',
    dayOrNight: 'N',
    expirationTimeUtc: 1797620296,
    iconCode: 22,
    iconCodeExtend: 2200,
    obsQualifierCode: null,
    obsQualifierSeverity: null,
    precip1Hour: 0,
    precip6Hour: 0,
    precip24Hour: 0,
    pressureAltimeter: 29.98,
    pressureChange: -0.01,
    pressureMeanSeaLevel: 1015.1,
    pressureTendencyCode: 2,
    pressureTendencyTrend: 'Falling',
    relativeHumidity: 55,
    snow1Hour: 0,
    snow6Hour: 0,
    snow24Hour: 0,
    sunriseTimeLocal: '2026-12-19T07:06:12+0530',
    sunriseTimeUtc: 1797644172,
    sunsetTimeLocal: '2026-12-19T18:05:10+0530',
    sunsetTimeUtc: 1797683710,
    temperature: 37,
    temperatureChange24Hour: 0,
    temperatureDewPoint: 60,
    temperatureFeelsLike: 37,
    temperatureHeatIndex: 37,
    temperatureMax24Hour: 73,
    temperatureMaxSince7Am: 73,
    temperatureMin24Hour: 37,
    temperatureWetBulbGlobe: 37,
    temperatureWindChill: 37,
    uvDescription: 'Low',
    uvIndex: 0,
    validTimeLocal: '2026-12-19T00:18:16+0530',
    validTimeUtc: 1797619696,
    visibility: 2.2,
    windDirection: 210,
    windDirectionCardinal: 'SSW',
    windGust: null,
    windSpeed: 5,
    wxPhraseLong: 'Snowfall',
    wxPhraseMedium: null,
    wxPhraseShort: null,
  };

  await page.route('**/v3/wx/observations/current**', async (route) => {
    await route.fulfill({ json: weatherData });
  });

  const weatherResponsePromise = page.waitForResponse((response) =>
    response.url().includes('/v3/wx/observations/current'),
  );

  await page.goto(
    'https://weather.com/en-IN/in/maharashtra/mumbai/locality/jacob-circle/today?Goto=Redirected',
    { waitUntil: 'domcontentloaded' },
  );

  const weatherResponse = await weatherResponsePromise;
  expect(weatherResponse.status()).toBe(200);
  await expect(weatherResponse.json()).resolves.toMatchObject({
    temperature: 37,
    wxPhraseLong: 'Snowfall',
  });
});
